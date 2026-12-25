// Neige qui tombe derrière le contenu (demandée par l'enseignant le 2026-12-13), sur l'écran de la lettre, la victoire et
// le diplôme de l'escape game de Noël : les flocons du décor vivant, sans les tas (le jeu dessine son propre sol enneigé).
// neige(true) l'installe une fois ; neige(false) la retire.
import { decor } from './decor.js?v=1c477f7f';

export const neige = (oui) => decor(oui && { neige: true }, {}, false);
