// Carte QR « RESET » : efface la partie de cette tablette.
import { effacer, lire } from './commun.js?v=7265656f';

effacer();
document.getElementById('etat').textContent = lire() ? 'La remise à zéro n\'a pas marché.' : 'Tablette prête ✓';
