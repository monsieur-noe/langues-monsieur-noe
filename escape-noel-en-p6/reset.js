// Carte QR « RESET » : efface la partie anglaise de cette tablette.
import { effacer, lire } from './commun-en.js?v=8ee171ed';

effacer();
document.getElementById('etat').textContent = lire() ? 'La remise à zéro n\'a pas marché.' : 'Tablette prête ✓';