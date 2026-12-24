<?php
/**
 * IDEX SARL : réception du formulaire de contact.
 * - POST JSON uniquement, réponse JSON.
 * - Validation côté serveur, champ piège (« site »), limite d'envois par adresse IP.
 * - Protection contre l'injection d'en-têtes (aucun retour à la ligne dans les en-têtes).
 * - Envoi par SMTP authentifié. Identifiants dans un fichier HORS du dossier public :
 *   voir config-smtp.example.php à la racine du projet.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $code, array $body): void {
    http_response_code($code);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, ['ok' => false, 'error' => 'Méthode non autorisée.']);
}

// ---------- Configuration (hors du dossier public) ----------
$candidates = [
    getenv('IDEX_SMTP_CONFIG') ?: '',
    dirname(__DIR__, 2) . '/idex-config/config-smtp.php',   // à côté du dossier public (ex. ~/idex-config/)
    dirname(__DIR__, 3) . '/idex-config/config-smtp.php',
];
$config = null;
foreach ($candidates as $file) {
    if ($file !== '' && is_file($file)) { $config = require $file; break; }
}
if (!is_array($config) || empty($config['host'])) {
    error_log('IDEX contact : configuration SMTP introuvable.');
    reply(500, ['ok' => false, 'error' => 'Le service d’envoi n’est pas encore configuré.']);
}

// ---------- Lecture et limite de taille ----------
$raw = file_get_contents('php://input', false, null, 0, 20000);
$in = json_decode($raw ?: '', true);
if (!is_array($in)) {
    reply(400, ['ok' => false, 'error' => 'Requête invalide.']);
}

// ---------- Limite d'envois par adresse IP (5 par heure) ----------
$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$dir = rtrim($config['rate_dir'] ?? sys_get_temp_dir(), '/');
$bucket = $dir . '/idex-contact-' . hash('sha256', $ip . ($config['salt'] ?? 'idex')) . '.json';
$now = time();
$hits = is_file($bucket) ? (json_decode((string) file_get_contents($bucket), true) ?: []) : [];
$hits = array_values(array_filter($hits, fn($t) => is_int($t) && $t > $now - 3600));
if (count($hits) >= (int) ($config['max_per_hour'] ?? 5)) {
    reply(429, ['ok' => false, 'error' => 'Trop d’envois depuis votre connexion. Réessayez dans une heure ou appelez-nous.']);
}

// ---------- Champ piège : les robots le remplissent, on fait comme si tout allait bien ----------
if (!empty($in['site'])) {
    reply(200, ['ok' => true, 'reference' => 'IDX-' . date('ymd') . '-0000']);
}

// ---------- Validation ----------
$clean = fn($v, int $max) => mb_substr(trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', (string) ($v ?? ''))), 0, $max);
$oneLine = fn($v, int $max) => preg_replace('/[\r\n]+/', ' ', $clean($v, $max));

$poles = ['infogerance' => 'Infogérance et support', 'developpement' => 'Développement et web', 'securite' => 'Sécurité et réseaux', 'materiel' => 'Matériel et communication'];
$urgences = ['bloquant' => 'C’est bloquant', 'mois' => 'Ce mois-ci', 'renseigne' => 'Je me renseigne'];

$d = [
    'pole'       => $oneLine($in['pole'] ?? '', 40),
    'sujet'      => $oneLine($in['sujet'] ?? '', 120),
    'besoin'     => $clean($in['besoin'] ?? '', 4000),
    'urgence'    => $oneLine($in['urgence'] ?? '', 20),
    'presence'   => $oneLine($in['presence'] ?? '', 60),
    'nom'        => $oneLine($in['nom'] ?? '', 120),
    'entreprise' => $oneLine($in['entreprise'] ?? '', 160),
    'email'      => $oneLine($in['email'] ?? '', 160),
    'telephone'  => $oneLine($in['telephone'] ?? '', 30),
];
$errors = [];
if (!isset($poles[$d['pole']])) $errors[] = 'domaine';
if (mb_strlen($d['besoin']) < 10) $errors[] = 'description du besoin';
if (!isset($urgences[$d['urgence']])) $errors[] = 'rythme';
if (mb_strlen($d['nom']) < 2) $errors[] = 'nom';
if (!filter_var($d['email'], FILTER_VALIDATE_EMAIL)) $errors[] = 'e-mail';
if ($d['telephone'] !== '' && !preg_match('/^[+()\d\s.\-]{6,30}$/', $d['telephone'])) $errors[] = 'téléphone';
if ($errors) {
    reply(422, ['ok' => false, 'error' => 'Vérifiez : ' . implode(', ', $errors) . '.']);
}

// ---------- Message ----------
$reference = 'IDX-' . date('ymd') . '-' . strtoupper(bin2hex(random_bytes(2)));
$subject = 'Demande ' . $reference . ' : ' . ($d['sujet'] !== '' ? $d['sujet'] : $poles[$d['pole']]);
$lines = [
    'Nouvelle demande reçue depuis le site.',
    '',
    'Référence  : ' . $reference,
    'Domaine    : ' . $poles[$d['pole']],
    'Sujet      : ' . ($d['sujet'] ?: '-'),
    'Rythme     : ' . $urgences[$d['urgence']],
    'Présence   : ' . ($d['presence'] ?: '-'),
    '',
    'Nom        : ' . $d['nom'],
    'Entreprise : ' . ($d['entreprise'] ?: '-'),
    'E-mail     : ' . $d['email'],
    'Téléphone  : ' . ($d['telephone'] ?: '-'),
    '',
    'Besoin :',
    $d['besoin'],
    '',
    '-- ',
    'Envoyé le ' . date('d/m/Y H:i') . ' (heure du serveur).',
];
$body = implode("\r\n", $lines);

// ---------- Envoi SMTP authentifié ----------
try {
    smtp_send($config, $config['to'] ?? 'contact@idex.ga', $subject, $body, $d['email'], $d['nom']);
} catch (Throwable $e) {
    error_log('IDEX contact : ' . $e->getMessage());
    reply(502, ['ok' => false, 'error' => 'Le message n’a pas pu être envoyé pour le moment.']);
}

$hits[] = $now;
@file_put_contents($bucket, json_encode($hits), LOCK_EX);
reply(200, ['ok' => true, 'reference' => $reference]);

// =====================================================================

function enc_header(string $s): string {
    return '=?UTF-8?B?' . base64_encode($s) . '?=';
}

/** Client SMTP minimal : SSL (465) ou STARTTLS (587), AUTH LOGIN. */
function smtp_send(array $c, string $to, string $subject, string $body, string $replyTo, string $replyName): void {
    $port = (int) ($c['port'] ?? 465);
    $secure = $c['secure'] ?? ($port === 465 ? 'ssl' : 'tls');
    // 'none' : connexion non chiffrée, réservée aux tests locaux.
    $remote = ($secure === 'ssl' ? 'ssl://' : 'tcp://') . $c['host'] . ':' . $port;
    $ctx = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
    $fp = @stream_socket_client($remote, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ctx);
    if (!$fp) throw new RuntimeException("Connexion SMTP impossible : $errstr ($errno)");
    stream_set_timeout($fp, 20);

    $read = function () use ($fp): string {
        $data = '';
        while (($line = fgets($fp, 515)) !== false) {
            $data .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') break;
        }
        return $data;
    };
    $cmd = function (?string $line, array $expect) use ($fp, $read): string {
        if ($line !== null) fwrite($fp, $line . "\r\n");
        $res = $read();
        if (!in_array((int) substr($res, 0, 3), $expect, true)) {
            throw new RuntimeException('Réponse SMTP inattendue : ' . trim($res));
        }
        return $res;
    };

    $helo = preg_replace('/[^a-z0-9.\-]/i', '', $_SERVER['SERVER_NAME'] ?? 'localhost') ?: 'localhost';
    $cmd(null, [220]);
    $cmd("EHLO $helo", [250]);
    if ($secure === 'tls') {
        $cmd('STARTTLS', [220]);
        if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT)) {
            throw new RuntimeException('Échec de STARTTLS.');
        }
        $cmd("EHLO $helo", [250]);
    }
    $cmd('AUTH LOGIN', [334]);
    $cmd(base64_encode($c['user']), [334]);
    $cmd(base64_encode($c['pass']), [235]);

    $from = $c['from'] ?? $c['user'];
    $fromName = $c['from_name'] ?? 'Site IDEX SARL';
    $cmd("MAIL FROM:<$from>", [250]);
    $cmd("RCPT TO:<$to>", [250, 251]);
    $cmd('DATA', [354]);

    $safeReply = filter_var($replyTo, FILTER_VALIDATE_EMAIL) ? $replyTo : $from;
    $headers = [
        'Date: ' . date(DATE_RFC2822),
        'From: ' . enc_header($fromName) . " <$from>",
        "To: <$to>",
        'Reply-To: ' . enc_header(str_replace(['"', "\r", "\n"], '', $replyName)) . " <$safeReply>",
        'Subject: ' . enc_header($subject),
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . (explode('@', $from)[1] ?? 'idex.ga') . '>',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
    ];
    $msg = implode("\r\n", $headers) . "\r\n\r\n" . chunk_split(base64_encode($body), 76, "\r\n");
    fwrite($fp, $msg . "\r\n.\r\n");
    $cmd(null, [250]);
    $cmd('QUIT', [221]);
    fclose($fp);
}
