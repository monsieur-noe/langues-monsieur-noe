// Carte QR « RESET » : efface la partie de cette tablette.
import { effacer, lire } from './commun.js?v=111a160d';

effacer();
document.getElementById('etat').textContent = lire() ? 'La remise à zéro n\'a pas marché.' : 'Tablette prête ✓';
