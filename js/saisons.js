// Saisons et fêtes (cahier 7.14, demandé le 2026-11-26) : d'après la date de l'appareil, rien n'est gardé.
// Toute l'année : teinte du fond selon la saison et petite frise sous l'en-tête.
// Pendant une fête de contenu/fetes.txt : frise de la fête et, autour du jour même, un message dans la langue du site.
// Accueil : décor vivant (js/decor.js), différent pour chaque saison et chaque fête ; rien si l'appareil demande moins d'animations.
// Aperçu pour l'enseignant (page de contrôle) : ?fete=noel ou ?saison=hiver dans l'adresse.
import { chargerTexte, lireFetes } from './donnees.js?v=1c477f7f';
import { parametre } from './outils.js?v=1c477f7f';
import { porterFete } from './heros.js?v=1c477f7f';
import { decor } from './decor.js?v=1c477f7f';

export const SAISONS = ['hiver', 'printemps', 'ete', 'automne'];
export const saisonDe = (mois) => SAISONS[Math.floor(((mois + 1) % 12) / 3)]; // déc.-fév. hiver, mars-mai printemps…
// Arène du combat (jeu-boss.js) : neige, fleurs ou feuilles ; rien en été.
export const saisonDu = (mois) => ({ hiver: 'neige', printemps: 'fleur', automne: 'feuille' })[saisonDe(mois)] || '';

// Petits dessins (viewBox 24), pour la frise et le décor vivant.
const MOTIFS = {
  flocon: '<g fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/></g>',
  fleur: '<g fill="#f9a8d4" stroke="#db2777" stroke-width="1.2"><circle cx="12" cy="6.5" r="4"/><circle cx="17.2" cy="10.3" r="4"/><circle cx="15.2" cy="16.5" r="4"/><circle cx="8.8" cy="16.5" r="4"/><circle cx="6.8" cy="10.3" r="4"/></g><circle cx="12" cy="12" r="3" fill="#facc15" stroke="#ca8a04" stroke-width="1.2"/>',
  feuille: '<path d="M5 19C5 10 10 5 20 4c0 9-5 15-15 15z" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/><path d="M5 19 14 10" fill="none" stroke="#b45309" stroke-width="1.5"/>',
  'feuille-rouge': '<path d="M5 19C5 10 10 5 20 4c0 9-5 15-15 15z" fill="#dc2626" stroke="#991b1b" stroke-width="1.5"/><path d="M5 19 14 10" fill="none" stroke="#991b1b" stroke-width="1.5"/>',
  soleil: '<path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="5" fill="#fde047" stroke="#f59e0b" stroke-width="1.5"/>',
  bulle: '<circle cx="12" cy="12" r="8" fill="#e0f2fe" fill-opacity=".7" stroke="#38bdf8" stroke-width="1.6"/><path d="M8.5 9a4 4 0 0 1 3-2.5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>',
  citrouille: '<path d="M12 5.5c1-2 2.5-2.5 3.5-2.5" fill="none" stroke="#15803d" stroke-width="2" stroke-linecap="round"/><ellipse cx="12" cy="14" rx="9" ry="7.5" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/><path d="M12 6.5v15M7 7.5c-2 4-2 9 0 13M17 7.5c2 4 2 9 0 13" fill="none" stroke="#c2410c" stroke-width="1.2"/>',
  'chauve-souris': '<path d="M12 9c-1 0-1.6.6-2 1.4C8.5 8 5.5 7.5 2 9c2 1 3 3 3 5 1.5-1.2 3.3-1.4 5-.5L12 16l2-2.5c1.7-.9 3.5-.7 5 .5 0-2 1-4 3-5-3.5-1.5-6.5-1-8 1.4-.4-.8-1-1.4-2-1.4z" fill="#6d28d9" stroke="#2e1065" stroke-width="1" stroke-linejoin="round"/><path d="M10.6 9.4l-.5-1.8M13.4 9.4l.5-1.8" stroke="#2e1065" stroke-width="1.2"/><circle cx="11.1" cy="11" r=".7" fill="#fff"/><circle cx="12.9" cy="11" r=".7" fill="#fff"/>',
  mandarine: '<circle cx="12" cy="13" r="8" fill="#fb923c" stroke="#c2410c" stroke-width="1.5"/><path d="M12 5c1.5-2 4-2.5 5.5-1.5-1 2-3 2.5-5.5 1.5z" fill="#22c55e" stroke="#15803d" stroke-width="1"/>',
  bonbon: '<path d="M7 12 2.5 8v8zM17 12l4.5-4v8z" fill="#f472b6" stroke="#be185d" stroke-width="1.3" stroke-linejoin="round"/><ellipse cx="12" cy="12" rx="5.5" ry="4.5" fill="#f472b6" stroke="#be185d" stroke-width="1.5"/><path d="M9.5 9.5l5 5" stroke="#fff" stroke-width="1.5"/>',
  sapin: '<path d="M12 2 5 11h3.5L4 17.5h16L15.5 11H19z" fill="#16a34a" stroke="#14532d" stroke-width="1.3" stroke-linejoin="round"/><rect x="10.5" y="17.5" width="3" height="4" fill="#92400e"/><circle cx="9" cy="14.5" r="1.1" fill="#ef4444"/><circle cx="14.5" cy="12" r="1.1" fill="#facc15"/>',
  etoile: '<path d="M12 2.5l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 16.9l-5.6 3 1.1-6.3L2.9 9.2l6.3-.9z" fill="#facc15" stroke="#ca8a04" stroke-width="1.3" stroke-linejoin="round"/>',
  confettis: '<rect x="3" y="4" width="5" height="3" rx="1" fill="#ef4444" transform="rotate(-20 5.5 5.5)"/><rect x="14" y="3" width="5" height="3" rx="1" fill="#3b82f6" transform="rotate(25 16.5 4.5)"/><rect x="8" y="11" width="5" height="3" rx="1" fill="#22c55e" transform="rotate(10 10.5 12.5)"/><rect x="15" y="15" width="5" height="3" rx="1" fill="#f59e0b" transform="rotate(-30 17.5 16.5)"/><circle cx="5" cy="18" r="1.8" fill="#a855f7"/>',
  oeuf: '<path d="M12 2.5c4 0 7 6 7 11a7 7 0 0 1-14 0c0-5 3-11 7-11z" fill="#c4b5fd" stroke="#6d28d9" stroke-width="1.4"/><path d="M5.3 12.5 8 10.5l2.7 2 2.6-2 2.7 2 2.7-2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="9" cy="16.5" r="1" fill="#facc15"/><circle cx="14.5" cy="17" r="1" fill="#facc15"/>',
  cloche: '<path d="M12 3.5c-3.5 0-5.5 3-5.5 6.5v4L4.5 17h15l-2-3v-4c0-3.5-2-6.5-5.5-6.5z" fill="#facc15" stroke="#a16207" stroke-width="1.4" stroke-linejoin="round"/><circle cx="12" cy="19" r="1.8" fill="#a16207"/><path d="M10 3.5c.5-1.2 3.5-1.2 4 0" fill="none" stroke="#dc2626" stroke-width="1.6"/>',
  ballon: '<path d="M12 2.5c3.6 0 6 2.8 6 6.3 0 4-3.3 7.2-6 7.2s-6-3.2-6-7.2c0-3.5 2.4-6.3 6-6.3z" fill="#ef4444" stroke="#991b1b" stroke-width="1.4"/><path d="M11 16h2l-1 1.5z" fill="#991b1b"/><path d="M12 17.5c-1 1.5 1 2.5 0 4.5" fill="none" stroke="#4f5a72" stroke-width="1.2"/>',
  cartable: '<path d="M9 6V4.5h6V6" fill="none" stroke="#7c2d12" stroke-width="1.6"/><rect x="3.5" y="6" width="17" height="14" rx="3" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.4"/><path d="M3.5 11h17" stroke="#7f1d1d" stroke-width="1.4"/><rect x="10" y="9.5" width="4" height="3" rx=".8" fill="#facc15" stroke="#a16207" stroke-width="1"/>',
  crayon: '<path d="M4 20l1.2-4.6L16.5 4.1a2.1 2.1 0 0 1 3 3L8.2 18.4z" fill="#facc15" stroke="#a16207" stroke-width="1.4" stroke-linejoin="round"/><path d="M4 20l1.2-4.6 3 3z" fill="#fde68a" stroke="#a16207" stroke-width="1.2" stroke-linejoin="round"/><path d="M15 5.6l3 3" stroke="#a16207" stroke-width="1.4"/><path d="M16.5 4.1a2.1 2.1 0 0 1 3 3l-1 1-3-3z" fill="#f472b6" stroke="#a16207" stroke-width="1.2"/>',
  'sapin-neige': '<path d="M12 2 5 11h3.5L4 17.5h16L15.5 11H19z" fill="#2f8f5b" stroke="#14532d" stroke-width="1.3" stroke-linejoin="round"/><rect x="10.5" y="17.5" width="3" height="4" fill="#92400e"/><path d="M12 2 8.6 6.4c1.200 1 2 .2 3.400.2s2.200.8 3.400-.2zM7.200 13.100c1.600 1.200 3-.2 4.800-.2s3.200 1.400 4.800.2" fill="#fff" stroke="#fff" stroke-width="1.200" stroke-linejoin="round"/>',
  cadeau: '<rect x="3.5" y="9" width="17" height="12" rx="1.2" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.4"/><rect x="2.5" y="6.5" width="19" height="4" rx="1" fill="#f87171" stroke="#7f1d1d" stroke-width="1.4"/><path d="M12 6.5V21" stroke="#facc15" stroke-width="2.6"/><path d="M12 6.5C10 3 6.5 3 7 5.2c.4 1.4 3 1.3 5 1.3zM12 6.5c2-3.5 5.5-3.5 5-1.3-.4 1.4-3 1.3-5 1.3z" fill="#facc15" stroke="#a16207" stroke-width="1.2"/>',
  'ballon-bleu': '<path d="M12 2.5c3.6 0 6 2.8 6 6.3 0 4-3.3 7.2-6 7.2s-6-3.2-6-7.2c0-3.5 2.4-6.3 6-6.3z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.4"/><path d="M11 16h2l-1 1.5z" fill="#1e3a8a"/><path d="M12 17.5c-1 1.5 1 2.5 0 4.5" fill="none" stroke="#4f5a72" stroke-width="1.2"/>',
  coquillage: '<path d="M12 20.500 9 18.500C4 16 2 12 3 8.500 4 5 7.500 3 12 3s8 2 9 5.500c1 3.500-1 7.500-6 10z" fill="#fdba94" stroke="#c2622d" stroke-width="1.400" stroke-linejoin="round"/><path d="M12 19V4M10 18.500 6 5.500M14 18.500l4-13M8.800 17.500 3.500 10M15.200 17.500l5.300-7.500" fill="none" stroke="#c2622d" stroke-width="1.100"/>',
  'etoile-mer': '<path d="M12 2.500c1.500 0 2 4.500 3.200 5.600s5.800.6 6.300 2-3.500 3.600-4 5.200 1.400 5.600.2 6.400S13.500 19 12 19s-4.500 3.500-5.700 2.700.7-4.800.2-6.400-4.500-3.800-4-5.200 5.100-.9 6.300-2S10.500 2.500 12 2.500z" fill="#fb7185" stroke="#be123c" stroke-width="1.400" stroke-linejoin="round"/><g fill="#ffe4e6"><circle cx="12" cy="7" r=".9"/><circle cx="12" cy="13" r="1.100"/><circle cx="17" cy="11.500" r=".9"/><circle cx="7" cy="11.500" r=".9"/><circle cx="15" cy="17" r=".9"/><circle cx="9" cy="17" r=".9"/></g>',
  petale: '<path d="M12 21C5 17 4 9 9 4c1 1.500 2 2 3 2s2-.5 3-2c5 5 4 13-3 17z" fill="#fbcfe8" stroke="#ec4899" stroke-width="1.3"/><path d="M12 19v-7" fill="none" stroke="#f472b6" stroke-width="1.2"/>',
  'feuille-brune': '<path d="M12 2c2 1.500 2 3.500 1.500 5C16 5 19 5.500 21 7c-1 2.500-3 3.500-5 3.500 2 1 3 3 2.500 5.500-2.500 0-4.500-1-5.500-3V18h-2v-5c-1 2-3 3-5.500 3C5 13.500 6 11.500 8 10.500 6 10.500 4 9.500 3 7c2-1.500 5-2 7.500 0C10 5.500 10 3.500 12 2z" fill="#ea7a2b" stroke="#9a3412" stroke-width="1.2" stroke-linejoin="round"/><path d="M12 6v16" fill="none" stroke="#9a3412" stroke-width="1.4"/>',
  'oeuf-rose': '<path d="M12 2.5c4 0 7 6 7 11a7 7 0 0 1-14 0c0-5 3-11 7-11z" fill="#f9a8d4" stroke="#be185d" stroke-width="1.4"/><path d="M6 10.500h12M5.200 15h13.600" fill="none" stroke="#fff" stroke-width="1.8"/>',
  'oeuf-vert': '<path d="M12 2.5c4 0 7 6 7 11a7 7 0 0 1-14 0c0-5 3-11 7-11z" fill="#86efac" stroke="#15803d" stroke-width="1.4"/><circle cx="9" cy="10" r="1.500" fill="#fff"/><circle cx="14.500" cy="12" r="1.500" fill="#fff"/><circle cx="10" cy="16" r="1.500" fill="#fff"/>',
};
// Confettis d'une seule couleur (décor vivant) : ils tournent sur eux-mêmes et se posent un par un.
const CONFETTIS = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#ec4899'];
CONFETTIS.forEach((c, i) => { MOTIFS[`confetti-${i}`] = `<rect x="3" y="7" width="18" height="11" fill="${c}"/>`; });
const confettis = CONFETTIS.map((c, i) => `confetti-${i}`);
// Traîneau du Père Noël et ses deux rennes, qui passent au-dessus des cartes (plus large que les autres dessins).
const renneVole = (x, y) => `<g fill="none" stroke="#7c4a21" stroke-width="2.2" stroke-linecap="round"><path d="M${x + 4} ${y + 6}l-5 7M${x + 7} ${y + 7}l-4 8M${x + 17} ${y + 6}l6 5M${x + 15} ${y + 7}l5 8"/></g>
  <ellipse cx="${x + 11}" cy="${y + 4}" rx="9" ry="4.6" fill="#a9713f"/><path d="M${x + 16} ${y + 3}l6-9 4 2-5 9z" fill="#a9713f"/><ellipse cx="${x + 26}" cy="${y - 6}" rx="4.6" ry="2.900" fill="#a9713f"/>
  <path d="M${x + 22} ${y - 8}l-2-7M${x + 21} ${y - 12}l-4-1M${x + 24} ${y - 8}l1-7M${x + 25} ${y - 12}l3-2" fill="none" stroke="#7c4a21" stroke-width="1.500" stroke-linecap="round"/><circle cx="${x + 30}" cy="${y - 6}" r="1.700" fill="#ef4444"/><path d="M${x + 1} ${y + 2}l-3-2" stroke="#7c4a21" stroke-width="2" stroke-linecap="round"/>`;
MOTIFS.traineau = { l: 132, h: 48, svg: `<path d="M50 26C64 22 78 24 100 23" fill="none" stroke="#a16207" stroke-width="1.300"/>${renneVole(66, 24)}${renneVole(98, 21)}
  <path d="M8 23c-2-10 4-16 11-16s11 7 9 17z" fill="#b7793f" stroke="#7c4a21" stroke-width="1.300"/><path d="M26 30c-1-11 3-16 10-16s10 6 9 16z" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.200"/><path d="M41 19l10 5" fill="none" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
  <circle cx="37" cy="11" r="4.500" fill="#fcd9bd"/><path d="M32.500 12c0 6 9 7 10 1-3 1.500-6 1-10-1z" fill="#fff" stroke="#d6dde8" stroke-width=".8"/><path d="M32 9c0-7 7-8 10-1z" fill="#dc2626"/><path d="M31.500 9.200h10.500" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/><circle cx="31" cy="4.500" r="1.900" fill="#fff" stroke="#d6dde8" stroke-width=".6"/>
  <path d="M5 21c0 12 3 16 13 16h24c9 0 11-7 11-17h-6c0 6-3 8-8 8H20c-7 0-8-3-8-9z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="1.400" stroke-linejoin="round"/><path d="M14 37v5M42 37v5M5 43h44c7 0 10-3 10-8" fill="none" stroke="#ca8a04" stroke-width="2.400" stroke-linecap="round"/>` };

// Chaque saison et chaque fête : motifs de la frise, décor vivant (js/decor.js), message (fêtes).
// Décor : neige (se pose et s'accumule), plane (feuilles, pétales, confettis : tombent en se balançant), objets (tombent et
// rebondissent), monte (bulles, ballons), chauves (vol), poses (posés d'avance en bas), herbe, fleurs, mer, sable (sur les cartes), semis (posés
// d'avance sur les cartes), passage, feux.
export const THEMES = {
  hiver: { frise: ['flocon'], decor: { neige: true, poses: ['sapin-neige'] } },
  printemps: { frise: ['fleur'], decor: { plane: ['petale'], taille: 15, herbe: true, fleurs: true } },
  ete: { frise: ['soleil'], decor: { monte: ['bulle'], mer: true, sable: true, semis: ['coquillage', 'etoile-mer'] } },
  automne: { frise: ['feuille', 'feuille-rouge'], decor: { plane: ['feuille', 'feuille-rouge', 'feuille-brune'] } },
  halloween: { frise: ['citrouille', 'chauve-souris'], decor: { chauves: true, plane: ['feuille', 'feuille-brune'], densite: 0.2, poses: ['citrouille'] }, message: { nl: 'Fijne Halloween!', en: 'Happy Halloween!', fr: 'Joyeux Halloween !' } },
  'saint-nicolas': { frise: ['mandarine', 'bonbon'], decor: { neige: true, objets: ['mandarine', 'bonbon'] }, message: { nl: 'Fijne Sinterklaas!', en: 'Happy Saint Nicholas Day!', fr: 'Bonne Saint-Nicolas !' } },
  noel: { frise: ['sapin', 'etoile'], decor: { neige: true, poses: ['sapin', 'cadeau'], passage: 'traineau' }, message: { nl: 'Vrolijk kerstfeest!', en: 'Merry Christmas!', fr: 'Joyeux Noël !' } },
  'nouvel-an': { frise: ['etoile', 'confettis'], decor: { neige: true, plane: confettis, taille: 9, densite: 0.3, feux: true }, message: { nl: 'Gelukkig nieuwjaar!', en: 'Happy New Year!', fr: 'Bonne année !' } },
  carnaval: { frise: ['confettis', 'ballon'], decor: { plane: confettis, taille: 10, densite: 0.75 }, message: { nl: 'Prettig carnaval!', en: 'Happy carnival!', fr: 'Bon carnaval !' } },
  paques: { frise: ['oeuf', 'cloche'], decor: { objets: ['oeuf', 'oeuf-rose', 'oeuf-vert', 'cloche'], herbe: true, fleurs: true }, message: { nl: 'Vrolijk Pasen!', en: 'Happy Easter!', fr: 'Joyeuses Pâques !' } },
  'fin-annee': { frise: ['ballon', 'soleil', 'ballon-bleu'], decor: { monte: ['ballon', 'ballon-bleu', 'bulle'], mer: true, sable: true, semis: ['coquillage', 'etoile-mer'] }, message: { nl: 'Fijne vakantie!', en: 'Have a great summer!', fr: 'Bonnes vacances !' } },
  rentree: { frise: ['cartable', 'crayon'], decor: { objets: ['crayon', 'cartable'] }, message: { nl: 'Welkom terug!', en: 'Welcome back!', fr: 'Bon retour à l\'école !' } },
};

// Minuit, n jours plus tard (par le calendrier : juste même au changement d'heure).
const decale = (d, n = 0) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
// Ce qui s'affiche le jour donné : saison, fête éventuelle (du premier au dernier jour), message de 3 jours avant la fête au lendemain.
export function themeDuJour(fetes, date = new Date()) {
  const jour = decale(date);
  const fete = fetes.find((f) => f.du <= jour && jour <= f.au);
  return {
    saison: saisonDe(jour.getMonth()),
    fete: fete?.nom || '',
    message: !!fete && jour >= decale(fete.jour, -3) && jour <= decale(fete.jour, 1),
  };
}

export function dessin(nom, attributs = {}) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  for (const [k, v] of Object.entries(attributs)) svg.setAttribute(k, v);
  svg.innerHTML = MOTIFS[nom];
  return svg;
}

// Frise décorative le long du bas de l'en-tête : les motifs se répètent tous les 56 px.
function frise(motifs) {
  const pas = 56;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'frise');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `<defs><pattern id="frise-motif" width="${pas * motifs.length}" height="18" patternUnits="userSpaceOnUse">${
    motifs.map((m, i) => `<svg x="${i * pas + 19}" width="18" height="18" viewBox="0 0 24 24">${MOTIFS[m]}</svg>`).join('')
  }</pattern></defs><rect width="100%" height="18" fill="url(#frise-motif)"/>`;
  return svg;
}

// Message de fête, dans la langue du site (les deux à l'accueil, avant le choix), avec le français dessous.
function message(theme, nom, langue) {
  const m = theme.message;
  const ligne = document.createElement('p');
  ligne.className = 'fete-message';
  ligne.append(dessin(theme.frise[0], { class: 'fete-dessin', 'aria-hidden': 'true' }));
  const mots = document.createElement('span');
  for (const code of langue ? [langue] : ['en', 'nl']) {
    const s = document.createElement('span');
    s.lang = code;
    s.textContent = m[code];
    mots.append(s, ' ');
  }
  const fr = document.createElement('span');
  fr.className = 'fr';
  fr.textContent = m.fr;
  mots.append(fr);
  ligne.append(mots);
  ligne.dataset.fete = nom;
  return ligne;
}

// Aperçu de l'enseignant (page de contrôle) : ?saison=hiver ou ?fete=noel dans l'adresse.
function apercu() {
  const saisonVoulue = SAISONS.includes(parametre('saison')) && parametre('saison');
  const feteVoulue = THEMES[parametre('fete')]?.message && parametre('fete');
  const moisFete = { halloween: 9, 'saint-nicolas': 11, noel: 11, 'nouvel-an': 0, carnaval: 1, paques: 2, 'fin-annee': 5, rentree: 8 }[feteVoulue];
  return { saisonVoulue, feteVoulue, saison: saisonVoulue || saisonDe(moisFete ?? new Date().getMonth()) }; // l'aperçu d'une fête prend sa saison
}

// Saison et fête du jour pour toute la page (fichier des fêtes lu une seule fois) : habillage, boss, héros.
let jourDuSite;
export function leJour() {
  jourDuSite ??= (async () => {
    const { saisonVoulue, feteVoulue, saison } = apercu();
    let jour;
    if (saisonVoulue) jour = { saison, fete: '', message: false };
    else if (feteVoulue) jour = { saison, fete: feteVoulue, message: true };
    else {
      try {
        jour = themeDuJour(lireFetes(await chargerTexte('contenu/fetes.txt')).fetes);
      } catch {
        jour = themeDuJour([]); // pas de fichier : seulement les saisons
      }
    }
    porterFete(jour.fete); // accessoire de fête du héros (site seulement)
    return jour;
  })();
  return jourDuSite;
}

// Objet de fête posé à côté du boss pendant une fête (les dessins des boss sont trop différents pour un chapeau).
export const OBJET_BOSS = { halloween: 'citrouille', 'saint-nicolas': 'mandarine', noel: 'cadeau', 'nouvel-an': 'etoile', carnaval: 'ballon', paques: 'oeuf', 'fin-annee': 'ballon-bleu', rentree: 'cartable' };
export async function objetDeFete(monstre) {
  const { fete } = await leJour();
  if (OBJET_BOSS[fete]) monstre.append(dessin(OBJET_BOSS[fete], { class: 'objet-fete', 'aria-hidden': 'true' }));
}

// Habille la page : à appeler une fois. `langue` : celle du site (vide à l'accueil avant le choix). `anime` : décor vivant (accueil seulement).
// `annonce` : le message de fête (accueil seulement : sur la page de chapitre, il ferait descendre les cartes et le combat sous l'écran du téléphone).
export async function habiller({ langue = '', anime = false, annonce = true } = {}) {
  document.documentElement.dataset.saison = apercu().saison; // tout de suite, avant de lire le fichier des fêtes
  const jour = await leJour();
  const theme = THEMES[jour.fete || jour.saison];
  const entete = document.querySelector('.marque');
  if (entete) entete.append(frise(theme.frise));
  if (annonce && jour.message && theme.message) document.querySelector('.corps')?.prepend(message(theme, jour.fete, langue));
  if (anime) decor(theme.decor, MOTIFS);
}
