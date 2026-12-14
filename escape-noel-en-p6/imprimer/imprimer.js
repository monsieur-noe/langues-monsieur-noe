// Escape game de Noël en anglais, P6 (tablette) : les pages à imprimer.
// <body data-page="qr"> : cartes QR ; « dossiers » : star card, glossaire (2 feuilles) et brouillon de chaque groupe ;
// « solutions » : la fiche de Mr Noé (solutions et indices). Tout vient de ../donnees.js.
import { el } from '../../js/outils.js?v=8ee171ed';
import { EN } from '../donnees.js?v=8ee171ed';
import { ETAPES, ETOILES, etoile, getal, reponses, etape } from '../commun-en.js?v=8ee171ed';
import { svg } from '../../escape-noel/commun.js?v=8ee171ed';
import { cheminQR } from '../../escape-noel/imprimer/qr.js?v=8ee171ed';
import { TRAIT, caseVide, feuilleSimple, feuille, titre } from '../../escape-noel/imprimer/decor.js?v=8ee171ed';

// Image du groupe : image Gemini de la version néerlandaise, sinon l'emoji.
function dessin(g) {
  const img = el('img', { src: `../../escape-noel/images/${g.beeld}.png`, alt: g.naam, class: 'dessin-noel' });
  img.addEventListener('error', () => img.replaceWith(el('span', { class: 'emoji-noel', role: 'img', 'aria-label': g.naam }, g.emoji)), { once: true });
  return img;
}
const tete = (texte, g) => el('div', { class: 'ligne-opdracht-noel' }, el('p', { class: 'opdracht-noel', lang: 'en' }, texte), el('span', { lang: 'en' }, g.naam));
const lettre = () => svg('0 0 100 70', `<rect x="6" y="6" width="88" height="58" rx="6" fill="#fff" stroke="${TRAIT}" stroke-width="6"/><path d="M8 10l42 30 42-30" fill="none" stroke="${TRAIT}" stroke-width="6" stroke-linejoin="round"/>`, 'la lettre');

// ---------- Cartes QR (8 par feuille) ----------
function codeQR(nom, adresse) {
  const { taille, chemin } = cheminQR(adresse);
  const code = svg(`0 0 ${taille} ${taille}`, `<rect width="${taille}" height="${taille}" fill="#fff"/><path d="${chemin}" fill="#000"/>`, `Code QR : ${nom}`);
  code.setAttribute('shape-rendering', 'crispEdges');
  code.classList.add('qr-noel');
  return code;
}
const adresseGroupe = (i) => `${EN.adresse}?groupe=${i + 1}`;
const carteQR = (nom, adresse, image, detail) => el('div', { class: 'carte-qr-noel' }, el('div', { class: 'carte-tete-noel' }, image, el('strong', { lang: 'en' }, nom)), codeQR(nom, adresse), el('p', { class: 'petit-noel' }, detail));
function pageQR() {
  const cartes = EN.groupes.map((g, i) => carteQR(g.naam, adresseGroupe(i), dessin(g), `Groupe ${i + 1} · anglais P6`));
  cartes.push(carteQR('RESET', `${EN.adresse}reset.html`, el('span', { class: 'emoji-noel', 'aria-hidden': 'true' }, '🔄'), 'Carte de Mr Noé : remet la partie anglaise à zéro.'));
  return [feuilleSimple(el('p', { class: 'consigne-noel' }, 'Découpez le long des pointillés. Gardez la carte RESET sur vous.'), sansQR(), el('div', { class: 'grille-qr-noel' }, ...cartes))];
}

// Secours sans code QR : l'adresse courte montre 6 boutons de groupe (jeu.js).
const courte = EN.adresse.replace('https://', '');
const sansQR = (g) => el('p', { class: 'petit-noel' }, 'Pas de code QR ? Dans Chrome, tapez ', el('strong', {}, courte), ' puis touchez ', el('strong', { lang: 'en' }, g ? g.naam : 'le bouton du groupe'), '.');

// ---------- My star card (couverture du dossier, avec le code QR du groupe) ----------
function pageStarCard(g, i) {
  return [feuille(el('div', { class: 'tete-dossier-noel' }, el('div', { class: 'image-tete-noel' }, dessin(g)),
    el('div', {}, el('p', { lang: 'en' }, 'From Santa'), el('p', { class: 'nom-groupe-noel', lang: 'en' }, g.naam), el('p', { class: 'petit-noel' }, `Groupe ${i + 1} · anglais P6`)),
    el('div', { class: 'qr-tete-noel' }, codeQR(g.naam, adresseGroupe(i)), el('p', { class: 'petit-noel' }, 'Scannez ce code avec la tablette.'))),
  sansQR(g),
  titre('My star card'),
  el('div', { class: 'brief-noel' }, lettre(), el('span', { class: 'nom-noel', lang: 'en' }, 'letter'), caseVide('case pour le nombre de la lettre')),
  el('div', { class: 'etoiles-noel' }, ...ETOILES.map((n, k) => el('div', { class: 'etoile-noel' }, etoile(n, false), el('span', { class: 'nom-noel', lang: 'en' }, EN.kleuren[n]), el('span', { class: 'petit-noel', lang: 'en' }, `riddle ${k + 1}`), caseVide(`case pour le chiffre de l'étoile ${EN.kleuren[n]}`)))),
  el('h2', { lang: 'en' }, 'The roles'),
  el('ul', { class: 'roles-noel' }, ...EN.rollen.lijst.map((r) => el('li', {}, el('span', { class: 'icone-noel', 'aria-hidden': 'true' }, r.icoon), el('strong', { lang: 'en' }, r.en), el('span', {}, r.fr)))))];
}

// ---------- The glossary (3 feuilles, les mêmes pour tous les groupes) ----------
function pageGlossary() {
  const theme = (t) => el('section', { class: 'theme-p56' }, el('h2', { lang: 'en' }, t.thema),
    el('ul', { class: 'glossaire-p56' }, ...t.woorden.map(([en, fr, e]) => el('li', {}, el('span', { class: 'emoji-glossaire-p56', 'aria-hidden': 'true' }, e), el('strong', { lang: 'en' }, en), el('span', {}, fr)))));
  return [[0, 3], [3, 5], [5]].map(([a, b], k) => feuille(titre(`The glossary (${k + 1})`), ...EN.glossary.slice(a, b).map(theme)));
}

// ---------- Scrap paper (1 feuille) : la grille de logique (riddle 2) et la carte (riddle 4), pour le crayon ----------
function pageBrouillon(g) {
  const r = EN.riddle2;
  const vide = (n) => Array.from({ length: n }, () => el('td', {}));
  const th = (t, cls = '') => el('th', { scope: 'col', lang: 'en', class: cls }, t);
  const grille = el('table', { class: 'logique-p56' },
    el('thead', {}, el('tr', {}, el('td', {}), ...r.countries.map((l) => th(l, 'vertical-p56')), ...r.presents.map((c, k) => th(c, `vertical-p56${k ? '' : ' separe-p56'}`)))),
    el('tbody', {}, ...r.elves.map((e) => el('tr', {}, el('th', { scope: 'row', lang: 'en' }, e), ...vide(4), ...vide(4).map((td, k) => { if (!k) td.classList.add('separe-p56'); return td; }))),
      ...r.presents.map((c, k) => el('tr', { class: k ? '' : 'separe-haut-p56' }, el('th', { scope: 'row', lang: 'en' }, c), ...vide(4), el('td', { class: 'sans-p56', colspan: '4' })))));
  const c = EN.riddle4;
  const pays = new Map(Object.values(c.countries).map((x) => [x.plek.join(','), x.nom]));
  const cellule = (a, b) => {
    if (a === c.start[0] && b === c.start[1]) return el('td', { class: 'pool-p56' }, el('span', { class: 'emoji-noel', 'aria-hidden': 'true' }, '🛷'), el('span', { lang: 'en' }, 'North Pole'));
    const n = pays.get(`${a},${b}`);
    return n ? el('td', { class: 'pays-p56' }, el('span', { lang: 'en' }, n)) : el('td', { class: 'mer-p56' });
  };
  const rose = svg('0 0 100 100', `<path d="M50 6l8 36-8 8-8-8zM50 94l-8-36 8-8 8 8zM94 50l-36 8-8-8 8-8zM6 50l36-8 8 8-8 8z" fill="#fff" stroke="${TRAIT}" stroke-width="3" stroke-linejoin="round"/>`, 'Rose des vents');
  return [feuille(tete('Scrap paper', g), el('h2', { lang: 'en' }, 'Riddle 2: who goes where? (✓ = yes, ✗ = no)'), grille,
    el('h2', { lang: 'en' }, 'Riddle 4: the map'),
    el('div', { class: 'carte-p56' },
      el('table', { class: 'kaart-p56', 'aria-label': 'Carte : 6 rangées, 7 colonnes' }, el('tbody', {}, ...[1, 2, 3, 4, 5, 6].map((a) => el('tr', {}, ...[1, 2, 3, 4, 5, 6, 7].map((b) => cellule(a, b)))))),
      el('div', { class: 'rose-p56', lang: 'en' }, el('span', {}, 'north'), el('div', {}, el('span', {}, 'west'), rose, el('span', {}, 'east')), el('span', {}, 'south'))),
    el('p', { class: 'consigne-noel petit-noel' }, 'Suivez le voyage de la tablette au crayon. Ne comptez pas la case où se trouve le traîneau.'))];
}

// ---------- Fiche de Mr Noé : solutions (1 feuille) et indices (1 feuille) ----------
function pageSolutions() {
  const sol = EN.groupes.map((g) => reponses(g.variante));
  const etoileDe = (n, v) => { const s = EN[n].ster; return s ? el('span', { class: 'petit-noel' }, `${EN.kleuren[s]} = ${getal(s, v)}`) : ''; };
  const table = el('table', { class: 'solutions-noel' },
    el('thead', {}, el('tr', {}, el('th', { scope: 'col' }, 'Étape'), ...EN.groupes.map((g, i) => el('th', { scope: 'col', lang: 'en' }, `${i + 1}. ${g.naam}`)))),
    el('tbody', {}, ...ETAPES.map((n, k) => el('tr', {}, el('th', { scope: 'row', lang: 'en' }, `${k && k < 7 ? `${k}. ` : ''}${EN[n].titel}`),
      ...EN.groupes.map((g, i) => el('td', {}, n === 'chest' ? el('strong', { class: 'grand-noel' }, sol[i][n]) : sol[i][n], el('br'), n === 'chest' ? el('span', { class: 'petit-noel' }, etape('chest', g.variante).sterren.map((s) => EN.kleuren[s]).join(', ')) : etoileDe(n, g.variante)))))));
  const indices = ETAPES.map((n) => [EN[n].titel, EN[n].indices, EN[n].secours]);
  return [feuilleSimple(titre('Solutions anglais P6 (Mr Noé)', false), el('div', { class: 'solutions-groupes-noel' }, table),
    el('p', {}, 'La tablette vérifie chaque réponse elle-même et donne l\'étoile. Riddle 2 : le groupe choisit, pour chaque lutin, son pays et son cadeau. Riddle 4 : le groupe touche le pays sur la carte, puis écrit la langue. Mot secret du diplôme : ', el('strong', {}, EN.motSecret), '.')),
  feuilleSimple(titre('Indices et codes de secours (Mr Noé)', false),
    el('p', {}, `Les mêmes pour tous les groupes. Les deux indices sont aussi sur la tablette (bouton « ${EN.hulpKnop} »). Groupe vraiment bloqué : bouton 🔑 de la tablette, puis le code de secours de l'étape.`),
    el('dl', { class: 'indices-p56' }, ...indices.flatMap(([t, ind, s]) => [el('dt', { lang: 'en' }, `${t} (secours ${s})`), ...ind.map((x, k) => el('dd', {}, `${k + 1}. ${x}`))])))];
}

const PAGES = {
  qr: pageQR,
  dossiers: () => EN.groupes.flatMap((g, i) => [pageStarCard, pageGlossary, pageBrouillon].flatMap((p) => p(g, i))),
  solutions: pageSolutions,
};
if (document.body.dataset.page in PAGES) {
  const imprimer = el('button', { type: 'button', class: 'bouton-noel' }, el('span', { 'aria-hidden': 'true' }, '🖨️ '), 'Imprimer');
  imprimer.addEventListener('click', () => window.print());
  document.querySelector('main').replaceChildren(el('nav', { class: 'barre-noel' }, el('a', { href: 'index.html', class: 'bouton-noel retour-noel' }, '← Toutes les pages'), imprimer), ...PAGES[document.body.dataset.page]());
}
