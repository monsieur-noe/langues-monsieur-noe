// Pages à imprimer de l'escape game de Noël (cahier de l'escape game, §9). Une seule page HTML par feuille ;
// <body data-page="…"> dit laquelle construire. Tout vient de ../donnees.js : rien à changer ici.
import { el } from '../../js/outils.js?v=b86dbdaa';
import { DONNEES as D } from '../donnees.js?v=b86dbdaa';
import { etoile, svg, etape, getal, reponses, etapes, etoilesJeu, bericht } from '../commun.js?v=b86dbdaa';
import { cheminQR } from './qr.js?v=b86dbdaa';

const TRAIT = '#000';
// Version courte (30 à 40 minutes, demandée le 2026-12-13) : « ?court=1 » à l'adresse de la page (qr, dossiers, solutions, sterrenkaart).
const COURT = new URLSearchParams(location.search).get('court') === '1';
const VERSION = COURT ? ' · version courte' : '';
const erreurs = [];
const mot = (id) => {
  if (!D.woorden[id]) erreurs.push(`Le mot « ${id} » manque dans la liste « woorden » de donnees.js.`);
  return D.woorden[id] || { nl: id, emoji: '?' };
};
const nom = (id) => mot(id).nl.split(' ').pop(); // « de ster » → « ster »

// Emoji qui sortent en carré noir dans le PDF (vu le 2026-12-11) : version en traits noirs.
const EMOJI_PAPIER = { '✂️': '✂︎' };
// Image Gemini (../images/<id>.png), sinon le dessin provisoire.
function dessin(id) {
  const w = mot(id);
  const img = el('img', { src: `../images/${id}.png`, alt: w.nl, class: 'dessin-noel' });
  img.addEventListener('error', () => img.replaceWith(el('span', { class: 'emoji-noel', role: 'img', 'aria-label': w.nl }, EMOJI_PAPIER[w.emoji] || w.emoji)), { once: true });
  return img;
}
const caseVide = (label) => el('span', { class: 'case-noel', role: 'img', 'aria-label': label });
const feuilleSimple = (...enfants) => el('section', { class: 'feuille-noel' }, ...enfants); // cartes QR et solutions : sans décor
// Feuille des élèves : cadre de Noël, houx dans les coins, et petits dessins à colorier dans la place qui reste en bas (décor ajouté le 2026-12-13).
let numero = 0;
const feuille = (...enfants) => el('section', { class: 'feuille-noel fete-noel' },
  ...['hg', 'hd', 'bg', 'bd'].map((c) => { const h = houx(); h.classList.add('coin-noel', c); return h; }),
  ...enfants, el('div', { class: 'bas-noel' }, coloriage(numero++)));
const titre = (texte, nl = true) => el('h1', { lang: nl ? 'nl' : 'fr' }, flocon(), el('span', {}, texte), flocon());
// Onglet « Opdracht N » en haut d'une feuille du dossier (« dossier: N » dans donnees.js).
const opdracht = (e) => (e.dossier ? el('p', { class: 'opdracht-noel', lang: 'nl' }, `Opdracht ${e.dossier}`) : '');

// ---------- Petits dessins (traits noirs, lisibles en noir et blanc) ----------
const fleche = (sens) => svg('0 0 60 40', `<path d="M4 20h40M30 6l16 14-16 14" fill="none" stroke="${TRAIT}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" transform="rotate(${{ rechts: 0, onder: 90, links: 180, boven: 270 }[sens]} 30 20)"/>`, { rechts: 'vers la droite', onder: 'vers le bas', links: 'vers la gauche', boven: 'vers le haut' }[sens]);
const huis = (n) => svg('0 0 100 100', `<path d="M6 40L50 6l44 34" fill="#fff" stroke="${TRAIT}" stroke-width="6" stroke-linejoin="round"/><rect x="14" y="38" width="72" height="56" fill="#fff" stroke="${TRAIT}" stroke-width="6"/><rect x="28" y="44" width="44" height="50" fill="#fff" stroke="${TRAIT}" stroke-width="5"/><text x="50" y="86" text-anchor="middle" font-size="44" font-weight="700" fill="${TRAIT}">${n}</text>`, `maison ${n}`);
const sapinDecor = () => svg('0 0 100 100', `<path d="M50 8L80 70H20z" fill="#fff" stroke="${TRAIT}" stroke-width="6" stroke-linejoin="round"/><path d="M28 52h44M36 34h28" stroke="${TRAIT}" stroke-width="4"/><rect x="43" y="70" width="14" height="18" fill="#fff" stroke="${TRAIT}" stroke-width="5"/>`, 'sapin');
const lettre = () => svg('0 0 100 70', `<rect x="6" y="6" width="88" height="58" rx="6" fill="#fff" stroke="${TRAIT}" stroke-width="6"/><path d="M8 10l42 30 42-30" fill="none" stroke="${TRAIT}" stroke-width="6" stroke-linejoin="round"/>`, 'la lettre');
// Décor (traits noirs, fond blanc : à colorier) : houx des coins, flocons du titre, dessins du bas.
// Le houx est tourné pour que ses baies se posent sur le coin du cadre et ses feuilles longent les deux bords.
const houx = () => svg('0 0 60 60', `<g transform="rotate(135 30 30)"><path d="M30 30C22 10 8 14 4 8c2 8-2 12 2 16-4 2-2 8 4 8 2 4 8 4 10 0 4 2 8-2 10-2z" fill="#fff" stroke="${TRAIT}" stroke-width="2.6" stroke-linejoin="round"/><path d="M30 30C50 22 46 8 52 4c-8 2-12-2-16 2-2-4-8-2-8 4-4 2-4 8 0 10-2 4 2 8 2 10z" fill="#fff" stroke="${TRAIT}" stroke-width="2.6" stroke-linejoin="round"/><path d="M30 30 10 14M30 30 46 10" stroke="${TRAIT}" stroke-width="1.6"/><circle cx="31" cy="35" r="5" fill="#fff" stroke="${TRAIT}" stroke-width="2.6"/><circle cx="39" cy="38" r="5" fill="#fff" stroke="${TRAIT}" stroke-width="2.6"/><circle cx="33" cy="44" r="5" fill="#fff" stroke="${TRAIT}" stroke-width="2.6"/></g>`);
const flocon = () => { const f = svg('0 0 24 24', `<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 3.5l3 3 3-3M9 20.5l3-3 3 3M3.5 10l3.5 2-3.5 2M20.5 10 17 12l3.5 2" fill="none" stroke="${TRAIT}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`); f.classList.add('flocon-titre-noel'); return f; };
const C = `fill="#fff" stroke="${TRAIT}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const DECOR = {
  sapin: `<path d="M50 6 74 44H62L84 78H66L90 112H10l24-34H16l22-34H26z" ${C}/><rect x="42" y="112" width="16" height="14" ${C}/><path d="M34 60q16 8 32-4M26 94q24 10 48-4" ${C} fill="none"/><circle cx="44" cy="40" r="4" ${C}/><circle cx="60" cy="72" r="4" ${C}/><circle cx="36" cy="100" r="4" ${C}/><circle cx="68" cy="102" r="4" ${C}/><path d="M50 0l3 6h6l-5 4 2 6-6-4-6 4 2-6-5-4h6z" ${C}/>`,
  cadeau: `<rect x="14" y="58" width="72" height="62" ${C}/><rect x="8" y="42" width="84" height="18" ${C}/><path d="M50 42v78" ${C}/><path d="M50 42C40 22 22 24 28 36c4 6 14 6 22 6zM50 42c10-20 28-18 22-6-4 6-14 6-22 6z" ${C}/><circle cx="30" cy="84" r="5" ${C}/><circle cx="70" cy="100" r="5" ${C}/>`,
  bonhomme: `<circle cx="50" cy="96" r="28" ${C}/><circle cx="50" cy="50" r="20" ${C}/><path d="M30 6h40l-4 20H34z" ${C}/><path d="M24 26h52" ${C}/><circle cx="43" cy="46" r="2.5" fill="${TRAIT}"/><circle cx="57" cy="46" r="2.5" fill="${TRAIT}"/><path d="M50 52l14 4-14 2z" ${C}/><path d="M32 66q18 8 36 0v8q-18 8-36 0z" ${C}/><circle cx="50" cy="88" r="3" fill="${TRAIT}"/><circle cx="50" cy="102" r="3" fill="${TRAIT}"/><path d="M24 86 6 72M76 86l18-14" ${C}/>`,
  etoile: `<path d="M50 14l10 22 24 3-18 16 5 24-21-12-21 12 5-24-18-16 24-3z" ${C}/><circle cx="50" cy="50" r="8" ${C}/>`,
  bougie: `<rect x="36" y="50" width="28" height="64" rx="3" ${C}/><path d="M36 64l28-10M36 82l28-10M36 100l28-10" ${C}/><path d="M50 50v-8" ${C}/><path d="M50 18c8 10 8 20 0 24-8-4-8-14 0-24z" ${C}/><path d="M22 118h56" ${C}/><path d="M24 118q-8-10 4-14M76 118q8-10-4-14" ${C} fill="none"/>`,
  cloche: `<path d="M50 30c-16 0-24 14-24 30v24l-8 12h64l-8-12V60c0-16-8-30-24-30z" ${C}/><circle cx="50" cy="104" r="7" ${C}/><path d="M42 30q8-14 16 0" ${C} fill="none"/><path d="M34 26 22 14l-6 10zM66 26l12-12 6 10z" ${C}/>`,
  boule: `<circle cx="50" cy="74" r="34" ${C}/><rect x="42" y="30" width="16" height="12" ${C}/><path d="M50 30q-8-14 0-20q8 6 0 20" ${C} fill="none"/><path d="M18 66q32 16 64 0M20 88q30 12 60 0" ${C} fill="none"/>`,
};
// Une rangée de 5 dessins, qui change d'une feuille à l'autre.
const NOMS_DECOR = Object.keys(DECOR);
const coloriage = (n) => svg('0 0 560 130', Array.from({ length: 5 }, (_, i) => `<g transform="translate(${i * 112 + 6} 2)">${DECOR[NOMS_DECOR[(n + i * 3) % NOMS_DECOR.length]]}</g>`).join(''));

// ---------- 1. Cartes QR (8 par feuille A4) ----------
function codeQR(nomCarte, adresse) {
  const { taille, chemin } = cheminQR(adresse);
  const code = svg(`0 0 ${taille} ${taille}`, `<rect width="${taille}" height="${taille}" fill="#fff"/><path d="${chemin}" fill="#000"/>`, `Code QR : ${nomCarte}`);
  code.setAttribute('shape-rendering', 'crispEdges');
  code.classList.add('qr-noel');
  return code;
}
const adresseGroupe = (g, i) => `${D.adresse}?groupe=${i + 1}&v=${g.variante}${COURT ? '&court=1' : ''}`;
function carteQR(nomCarte, adresse, image, detail) {
  return el('div', { class: 'carte-qr-noel' }, el('div', { class: 'carte-tete-noel' }, image, el('strong', { lang: 'nl' }, nomCarte)), codeQR(nomCarte, adresse), el('p', { class: 'petit-noel' }, detail));
}
function pageQR() {
  const cartes = D.groupes.map((g, i) => carteQR(g.naam, adresseGroupe(g, i), dessin(g.beeld), `Groupe ${i + 1} · variante ${g.variante}${VERSION}`));
  cartes.push(carteQR('RESET', `${D.adresse}reset.html`, el('span', { class: 'emoji-noel', 'aria-hidden': 'true' }, '🔄'), 'Carte de Meester Noé : remet la tablette à zéro.'));
  const feuilles = [];
  for (let i = 0; i < cartes.length; i += 8) {
    feuilles.push(feuilleSimple(i ? '' : el('p', { class: 'consigne-noel' }, 'Découpez le long des pointillés. Gardez la carte RESET sur vous.'), el('div', { class: 'grille-qr-noel' }, ...cartes.slice(i, i + 8))));
  }
  return feuilles;
}

// ---------- 2. Mijn sterrenkaart ----------
// Dans un dossier (`i` = numéro du groupe - 1), elle sert aussi de couverture : image, nom et code QR du groupe en haut (6 feuilles par dossier, demandé le 2026-12-13).
function pageSterrenkaart(groupe, i) {
  const tete = i === undefined
    ? el('p', { class: 'ligne-noel' }, el('span', { lang: 'nl' }, 'Groep:'), el('span', { class: 'trait-noel', lang: 'nl' }, groupe?.naam || ''))
    : el('div', { class: 'tete-dossier-noel' }, el('div', { class: 'image-tete-noel' }, dessin(groupe.beeld)),
      el('div', {}, el('p', { lang: 'nl' }, 'Van de Kerstman'), el('p', { class: 'nom-groupe-noel', lang: 'nl' }, groupe.naam), el('p', { class: 'petit-noel' }, `Groupe ${i + 1}${VERSION}`)),
      el('div', { class: 'qr-tete-noel' }, codeQR(groupe.naam, adresseGroupe(groupe, i)), el('p', { class: 'petit-noel' }, 'Scannez ce code avec la tablette.')));
  return [feuille(tete, titre('Mijn sterrenkaart'),
    el('div', { class: 'brief-noel' }, lettre(), el('span', { class: 'nom-noel', lang: 'nl' }, 'brief'), caseVide('case pour le chiffre de la lettre')),
    el('div', { class: 'etoiles-noel' }, ...etoilesJeu(COURT).map((n) => el('div', { class: 'etoile-noel' }, etoile(n, false), el('span', { class: 'nom-noel', lang: 'nl' }, n), caseVide(`case pour le chiffre de l'étoile ${n}`)))),
    el('h2', { lang: 'nl' }, 'De rollen'),
    el('ul', { class: 'roles-noel' }, ...D.rollen.lijst.map((r) => el('li', {}, el('span', { class: 'icone-noel', 'aria-hidden': 'true' }, r.icoon), el('strong', { lang: 'nl' }, r.nl), el('span', {}, r.fr)))))];
}

// ---------- 3. Het woordenboek : les 12 objets de l'atelier + celui qui manque + les mots du woordzoeker, par ordre alphabétique ----------
// Les mots à étoile du woordzoeker (neus, gans…) sont mélangés aux autres (demandé le 2026-12-13) : seul KERSTSOK a 8 lettres, comme le cadenas de l'énigme 1.
function pageWoordenboek() {
  const ids = [...new Set([...D.enigme1.objets.map((o) => o.id), D.enigme1.antwoord, ...D.enigme5.mots].map((x) => x.toLowerCase()))].sort((a, b) => nom(a).localeCompare(nom(b), 'nl'));
  return [feuille(titre('Het woordenboek'), el('div', { class: 'mots-noel woordenboek-noel' }, ...ids.map((id) => {
    const [article, ...reste] = mot(id).nl.split(' ');
    return el('div', { class: 'mot-noel' }, dessin(id), el('p', { lang: 'nl' }, el('span', { class: 'article-noel' }, article), ' ', el('strong', {}, reste.join(' '))));
  })))];
}

// ---------- 4. Het codeboek van de elf : 6 mots utiles + 6 pièges, mélangés (liste du cahier de l'escape game, §9) ----------
// vis, wortel, huis ajoutés le 2026-12-13 pour les woordzoekers des groupes D, E, F (ZEVEN, TWEE, ACHT).
const CODEBOEK = ['trui', 'zon', 'boot', 'lat', 'muts', 'auto', 'pen', 'fiets', 'schaar', 'boek', 'bus', 'trein', 'vis', 'wortel', 'huis'];
function pageCodeboek() {
  // Chaque image du message codé doit se trouver dans le woordenboek ou le codeboek.
  const connus = new Set([...D.enigme1.objets.map((o) => o.id), D.enigme1.antwoord.toLowerCase(), ...CODEBOEK]);
  // Le woordenboek contient aussi les mots du woordzoeker de la variante A (neus, gans…).
  const dansWoordenboek = (id) => connus.has(id) || D.enigme5.mots.includes(id.toUpperCase());
  for (const v of Object.keys(D.finale.berichten)) {
    etape('enigme2', v).mots.flatMap((m) => m.beelden).concat(D.enigme2.voorbeeld).forEach((id) => { if (!dansWoordenboek(id)) erreurs.push(`L'image « ${id} » de l'énigme 2 (variante ${v}) n'est ni dans le woordenboek ni dans le codeboek.`); });
    etape('enigme5', v).etoiles.forEach((m) => { if (!dansWoordenboek(m.toLowerCase())) erreurs.push(`Le mot à étoile « ${m} » (variante ${v}) n'est ni dans le woordenboek ni dans le codeboek.`); });
  }
  return [feuille(opdracht(D.enigme2), titre('Het codeboek van de elf'), el('div', { class: 'mots-noel' }, ...CODEBOEK.map((id) => el('div', { class: 'mot-noel' }, dessin(id), el('p', { lang: 'nl' }, el('strong', {}, nom(id)))))))];
}

// ---------- 5. Grille logique : prénoms en lignes, cadeaux en colonnes, sans portraits ----------
function pageLogique() {
  const e = D.enigme3;
  return [feuille(opdracht(e), titre(e.titel),
    el('p', { class: 'consigne-noel legende-noel' }, el('span', { lang: 'nl' }, '✓ = ja'), el('span', { lang: 'nl' }, e.geen)),
    el('table', { class: 'logique-noel' },
      el('thead', {}, el('tr', {}, el('td', {}), ...e.cadeaus.map((id) => el('th', { scope: 'col' }, dessin(id), el('span', { lang: 'nl' }, nom(id)))))),
      el('tbody', {}, ...e.kinderen.map((k) => el('tr', {}, el('th', { scope: 'row', lang: 'nl' }, k.naam), ...e.cadeaus.map(() => el('td', {})))))))];
}

// ---------- 6. De woordzoeker : la grille exacte + les mots en images, un tiret par lettre ----------
// Une grille par groupe (sa variante) ; sans groupe (page seule) : les grilles de tous les groupes.
// Les mots à étoile portent ★1 à ★5 : la consigne ne dit pas pourquoi, c'est l'énigme (demandé le 2026-12-13).
function pageWoordzoeker(groupe) {
  if (!groupe) return D.groupes.flatMap((g) => pageWoordzoeker(g));
  const e = etape('enigme5', groupe.variante);
  const grille = e.grilles[groupe.variante];
  if (!grille) erreurs.push(`Pas de grille « ${groupe.variante} » dans enigme5.grilles de donnees.js.`);
  return [feuille(el('div', { class: 'ligne-opdracht-noel' }, opdracht(e), el('span', { lang: 'nl' }, groupe.naam)), titre(e.titel),
    el('p', { class: 'consigne-noel' }, el('span', { lang: 'nl' }, e.zoek.nl), ' ', el('strong', { class: 'sens-noel', 'aria-label': 'vers la droite, vers le bas, en diagonale' }, '→ ↓ ↘'), el('br'), el('span', { class: 'petit-noel' }, e.fr)),
    el('table', { class: 'zoeker-noel', 'aria-label': 'Grille de mots mêlés' }, el('tbody', {}, ...(grille || []).map((ligne) => el('tr', {}, ...ligne.split('').map((l) => el('td', {}, l)))))),
    el('div', { class: 'a-trouver-noel' }, ...e.mots.map((m) => {
      const n = e.etoiles.indexOf(m) + 1;
      return el('div', { class: 'mot-noel' }, dessin(m.toLowerCase()), n ? el('span', { class: 'etoile-mot-noel', 'aria-label': `étoile ${n}` }, `★${n}`) : '',
        el('p', { class: 'tirets-noel', 'aria-label': `${m.length} lettres` }, ...Array.from({ length: m.length }, () => el('span', {}, ''))));
    })))];
}

// ---------- 7. De kaart van het Kerstdorp : plan 6 × 6 ----------
// Décors sans chiffre (jamais sur une maison ni sur le départ).
const DECORS = [[1, 3], [2, 2], [2, 4], [4, 5], [5, 1], [4, 6], [5, 6], [3, 3]];
function pageKaart() {
  const e = D.enigme6;
  const maisons = new Map(e.huizen.map(([r, c, n]) => [`${r},${c}`, n]));
  const decors = new Set(DECORS.map(([r, c]) => `${r},${c}`));
  const contenu = (r, c) => {
    if (r === 1 && c === 1) return [dessin('slee'), el('span', { class: 'petit-noel', lang: 'nl' }, 'start')];
    if (maisons.has(`${r},${c}`)) return [huis(maisons.get(`${r},${c}`))];
    return decors.has(`${r},${c}`) ? [sapinDecor()] : [];
  };
  const nums = [1, 2, 3, 4, 5, 6];
  const exemple = el('div', { class: 'exemple-noel' },
    el('p', { lang: 'nl' }, el('strong', {}, 'Voorbeeld:')), fleche('rechts'), el('strong', { class: 'grand-noel' }, '2'),
    el('div', { class: 'bande-noel' }, el('span', {}, dessin('slee')), el('span', {}, el('span', { 'aria-hidden': 'true' }, '👣'), el('small', {}, '1')), el('span', {}, el('span', { 'aria-hidden': 'true' }, '👣'), el('small', {}, '2'))));
  return [feuille(opdracht(e), titre('De kaart van het Kerstdorp'), exemple,
    el('table', { class: 'kaart-noel', 'aria-label': 'Plan du village, 6 rangées et 6 colonnes' },
      el('thead', {}, el('tr', {}, el('td', {}), ...nums.map((c) => el('th', { scope: 'col' }, String(c))))),
      el('tbody', {}, ...nums.map((r) => el('tr', {}, el('th', { scope: 'row' }, String(r)), ...nums.map((c) => el('td', {}, ...contenu(r, c))))))))];
}

// ---------- 8. Les dossiers des groupes (remplacent les enveloppes, décidé le 2026-12-11) ----------
// Pour chaque groupe : sterrenkaart avec la couverture en haut (code QR du groupe), woordenboek, puis une feuille par « Opdracht N » :
// 6 feuilles, un nombre pair pour le recto verso (demandé le 2026-12-13).
// Version courte : seulement les feuilles de ses énigmes (4 feuilles : sterrenkaart, woordenboek, Opdracht 2 et 3).
function pageDossiers() {
  const pages = [['enigme2', pageCodeboek], ['enigme3', pageLogique], ['enigme5', pageWoordzoeker], ['enigme6', pageKaart]].filter(([n]) => D[n].dossier && etapes(COURT).includes(n)).map(([, page]) => page);
  return D.groupes.flatMap((g, i) => [...pageSterrenkaart(g, i), ...pageWoordenboek(), ...pages.flatMap((page) => page(g))]);
}

// ---------- 9. Fiche solutions de l'enseignant (une page) ----------
const tableau = (entetes, lignes) => el('table', { class: 'solutions-noel' }, el('thead', {}, el('tr', {}, ...entetes.map((t) => el('th', { scope: 'col' }, t)))), el('tbody', {}, ...lignes.map((l) => el('tr', {}, ...l.map((c) => el('td', {}, c))))));
const FLECHES = { rechts: '→', onder: '↓', links: '←', boven: '↑' };
// Chaque groupe a ses propres réponses (décidé le 2026-12-13) : une colonne par groupe.
function pageSolutions() {
  const groupes = D.groupes.map((g) => ({ g, r: reponses(g.variante, COURT) }));
  groupes.forEach(({ g }) => chemin(g.variante)); // vérifie le chemin de chaque groupe sur le plan
  const ligne = (titreEtape, secours, cellule) => [el('span', {}, el('strong', { lang: 'nl' }, titreEtape), el('br'), `secours ${secours}`), ...groupes.map(cellule)];
  const etoileCase = (n, v) => (D[n].ster ? el('span', { class: 'petit-noel' }, el('br'), `${D[n].ster} = ${getal(D[n].ster, v)}`) : '');
  const lignes = [
    ligne('De brief', D.accueil.secours, () => D.accueil.antwoord),
    ...etapes(COURT).slice(1, -1).map((n, k) => ligne(`${k + 1}. ${D[n].titel}`, D[n].secours, ({ g, r }) => el('span', {}, r[n], etoileCase(n, g.variante)))),
    ligne(D.finale.titel, D.finale.secours, ({ g, r }) => el('span', {}, el('strong', { class: 'grand-noel' }, r.finale), el('br'), el('span', { class: 'petit-noel' }, bericht(g.variante, COURT).sterren.join(', ')))),
  ];
  return [feuilleSimple(titre(`Solutions (Meester Noé)${VERSION}`, false),
    el('div', { class: 'solutions-groupes-noel' }, tableau(['Étape', ...D.groupes.map((g, i) => el('span', { lang: 'nl' }, `${i + 1}. ${g.naam}`, el('br'), `variante ${g.variante}`))], lignes)),
    el('p', {}, `Mot secret du diplôme : `, el('strong', {}, D.motSecret), `. Page enseignant : maitre.html, code ${D.pin}.`),
    el('p', { class: 'petit-noel' }, `Énigme 2, mot 4 : on lit de droite à gauche.${COURT ? '' : ' Énigme 6 : départ sur la slee en (1,1), on ne compte pas la case où l\'on est.'} Le code du coffre : 4 (la lettre), puis les étoiles citées au téléphone.`))];
}

// Énigme 6 : les cases d'arrêt du chemin d'une variante, depuis la slee en (1,1). Vérifie le plan : aucune maison sur le chemin, la bonne au bout.
const PAS = { rechts: [0, 1], onder: [1, 0], links: [0, -1], boven: [-1, 0] };
function chemin(v = 'A') {
  const e6 = etape('enigme6', v), arrets = [[1, 1]];
  for (const x of e6.etappes) {
    const [r, c] = arrets.at(-1), [dr, dc] = PAS[x.richting], n = Number(x.antwoord);
    arrets.push([r + dr * n, c + dc * n]);
  }
  const maison = (r, c) => e6.huizen.find(([hr, hc]) => hr === r && hc === c)?.[2];
  arrets.slice(1, -1).forEach(([r, c]) => { if (maison(r, c) !== undefined) erreurs.push(`Énigme 6 (variante ${v}) : une maison est sur le chemin, en (${r},${c}).`); });
  const [r, c] = arrets.at(-1);
  if (String(maison(r, c)) !== e6.antwoord) erreurs.push(`Énigme 6 (variante ${v}) : le chemin arrive en (${r},${c}), mais la maison ${e6.antwoord} n'y est pas.`);
  return arrets;
}

const PAGES = { qr: pageQR, sterrenkaart: pageSterrenkaart, woordenboek: pageWoordenboek, codeboek: pageCodeboek, logique: pageLogique, woordzoeker: pageWoordzoeker, kaart: pageKaart, dossiers: pageDossiers, solutions: pageSolutions };

const imprimer = el('button', { type: 'button', class: 'bouton-noel' }, el('span', { 'aria-hidden': 'true' }, '🖨️ '), 'Imprimer');
imprimer.addEventListener('click', () => window.print());
const barre = el('nav', { class: 'barre-noel' }, el('a', { href: 'index.html', class: 'bouton-noel retour-noel' }, '← Toutes les pages'), imprimer);
const feuilles = PAGES[document.body.dataset.page]();
const zone = document.querySelector('main');
zone.replaceChildren(barre, ...(erreurs.length ? [el('div', { class: 'erreurs', role: 'alert' }, el('p', {}, el('strong', {}, 'À corriger dans donnees.js :')), el('ul', {}, ...[...new Set(erreurs)].map((t) => el('li', {}, t))))] : []), ...feuilles);
