// Carte QR « RESET » : efface la partie anglaise de cette tablette.
import { effacer, lire } from './commun-en.js?v=b254143b';

effacer();
document.getElementById('etat').textContent = lire() ? 'La remise à zéro n\'a pas marché.' : 'Tablette prête ✓';