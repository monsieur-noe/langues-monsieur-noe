// Carte QR « RESET » : efface la partie de cette tablette.
import { effacer, lire } from './commun.js?v=fc1ef3a3';

effacer();
document.getElementById('etat').textContent = lire() ? 'La remise à zéro n\'a pas marché.' : 'Tablette prête ✓';
