import RackScene from './RackScene';
import CodeScene from './CodeScene';
import PlanScene from './PlanScene';
import PrintScene from './PrintScene';

export const SCENE_DU_POLE = { infogerance: RackScene, developpement: CodeScene, securite: PlanScene, materiel: PrintScene };
// Fond de chaque chapitre (section 7).
export const FOND_DU_POLE = { infogerance: 'bg-ink2', developpement: 'bg-white', securite: 'bg-deep', materiel: 'bg-lime' };

export default function PoleScene({ pole, className }) {
  const Scene = SCENE_DU_POLE[pole];
  return Scene ? <Scene className={className} /> : null;
}
