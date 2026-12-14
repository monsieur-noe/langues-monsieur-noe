// Carte QR « RESET » : efface la partie anglaise de cette tablette.
import { effacer, lire } from './commun-en.js?v=a1820ede';

effacer();
document.getElementById('etat').textContent = lire() ? 'La remise à zéro n\'a pas marché.' : 'Tablette prête ✓';