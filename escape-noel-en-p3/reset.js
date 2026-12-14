// Carte QR « RESET » de la version anglaise P3 : efface la partie anglaise de cette tablette (clé escapeNoelEnP3).
import { effacer, lire } from './commun.js?v=b254143b';

effacer();
document.getElementById('etat').textContent = lire() ? 'La remise à zéro n\'a pas marché.' : 'Tablette prête ✓';
