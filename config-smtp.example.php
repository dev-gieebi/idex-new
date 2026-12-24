<?php
/**
 * Modèle de configuration SMTP pour public/api/contact.php.
 *
 * 1. Copiez ce fichier sous le nom config-smtp.php dans un dossier « idex-config »
 *    placé À CÔTÉ du dossier public du site (jamais dans public_html / www) :
 *        /home/votre-compte/idex-config/config-smtp.php
 *        /home/votre-compte/public_html/   <- contenu de dist/
 * 2. Remplissez les valeurs ci-dessous avec l'accès SMTP fourni par LWS.
 * 3. Ne versionnez jamais config-smtp.php (il est déjà dans .gitignore).
 *
 * TODO(IDEX) : accès SMTP (serveur, port, identifiant, mot de passe).
 */
return [
    'host'         => 'mail.idex.ga',       // serveur SMTP (exemple)
    'port'         => 465,                  // 465 = SSL ; 587 = STARTTLS
    'secure'       => 'ssl',                // 'ssl' ou 'tls' ('none' : tests locaux uniquement)
    'user'         => 'contact@idex.ga',
    'pass'         => 'MOT-DE-PASSE',
    'from'         => 'contact@idex.ga',    // adresse d'expédition autorisée par le serveur
    'from_name'    => 'Site IDEX SARL',
    'to'           => 'contact@idex.ga',    // destinataire des demandes
    'max_per_hour' => 5,                    // envois autorisés par adresse IP et par heure
    'salt'         => 'changez-cette-valeur',
    // 'rate_dir'  => '/home/votre-compte/idex-config/limites', // facultatif
];
