// Pages à imprimer de l'escape game de Noël (cahier de l'escape game, §9). Une seule page HTML par feuille ;
// <body data-page="…"> dit laquelle construire. Tout vient de ../donnees.js : rien à changer ici.
import { el } from '../../js/outils.js?v=7265656f';
import { DONNEES as D } from '../donnees.js?v=7265656f';
import { etoile, svg, codeFinal } from '../commun.js?v=7265656f';
import { cheminQR } from './qr.js?v=fc1ef3a3';

const TRAIT = '#000';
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
const feuille = (titre, ...enfants) => el('section', { class: 'feuille-noel' }, titre, ...enfants);
const titre = (texte, nl = true) => el('h1', { lang: nl ? 'nl' : 'fr' }, texte);
// Onglet « Opdracht N » en haut d'une feuille du dossier (« dossier: N » dans donnees.js).
const opdracht = (e) => (e.dossier ? el('p', { class: 'opdracht-noel', lang: 'nl' }, `Opdracht ${e.dossier}`) : '');

// ---------- Petits dessins (traits noirs, lisibles en noir et blanc) ----------
const fleche = (sens) => svg('0 0 60 40', `<path d="M4 20h40M30 6l16 14-16 14" fill="none" stroke="${TRAIT}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" transform="rotate(${{ rechts: 0, onder: 90, links: 180, boven: 270 }[sens]} 30 20)"/>`, { rechts: 'vers la droite', onder: 'vers le bas', links: 'vers la gauche', boven: 'vers le haut' }[sens]);
const huis = (n) => svg('0 0 100 100', `<path d="M6 40L50 6l44 34" fill="#fff" stroke="${TRAIT}" stroke-width="6" stroke-linejoin="round"/><rect x="14" y="38" width="72" height="56" fill="#fff" stroke="${TRAIT}" stroke-width="6"/><rect x="28" y="44" width="44" height="50" fill="#fff" stroke="${TRAIT}" stroke-width="5"/><text x="50" y="86" text-anchor="middle" font-size="44" font-weight="700" fill="${TRAIT}">${n}</text>`, `maison ${n}`);
const sapinDecor = () => svg('0 0 100 100', `<path d="M50 8L80 70H20z" fill="#fff" stroke="${TRAIT}" stroke-width="6" stroke-linejoin="round"/><path d="M28 52h44M36 34h28" stroke="${TRAIT}" stroke-width="4"/><rect x="43" y="70" width="14" height="18" fill="#fff" stroke="${TRAIT}" stroke-width="5"/>`, 'sapin');
const lettre = () => svg('0 0 100 70', `<rect x="6" y="6" width="88" height="58" rx="6" fill="#fff" stroke="${TRAIT}" stroke-width="6"/><path d="M8 10l42 30 42-30" fill="none" stroke="${TRAIT}" stroke-width="6" stroke-linejoin="round"/>`, 'la lettre');

// ---------- 1. Cartes QR (8 par feuille A4) ----------
function carteQR(nomCarte, adresse, image, detail) {
  const { taille, chemin } = cheminQR(adresse);
  const code = svg(`0 0 ${taille} ${taille}`, `<rect width="${taille}" height="${taille}" fill="#fff"/><path d="${chemin}" fill="#000"/>`, `Code QR : ${nomCarte}`);
  code.setAttribute('shape-rendering', 'crispEdges');
  code.classList.add('qr-noel');
  return el('div', { class: 'carte-qr-noel' }, el('div', { class: 'carte-tete-noel' }, image, el('strong', { lang: 'nl' }, nomCarte)), code, el('p', { class: 'petit-noel' }, detail));
}
function pageQR() {
  const cartes = D.groupes.map((g, i) => carteQR(g.naam, `${D.adresse}?groupe=${i + 1}&v=${g.variante}`, dessin(g.beeld), `Groupe ${i + 1} · variante ${g.variante}`));
  cartes.push(carteQR('RESET', `${D.adresse}reset.html`, el('span', { class: 'emoji-noel', 'aria-hidden': 'true' }, '🔄'), 'Carte de Meester Noé : remet la tablette à zéro.'));
  const feuilles = [];
  for (let i = 0; i < cartes.length; i += 8) {
    feuilles.push(feuille(i ? '' : el('p', { class: 'consigne-noel' }, 'Découpez le long des pointillés. Gardez la carte RESET sur vous.'), el('div', { class: 'grille-qr-noel' }, ...cartes.slice(i, i + 8))));
  }
  return feuilles;
}

// ---------- 2. Mijn sterrenkaart ----------
function pageSterrenkaart(groupe) {
  return [feuille(titre('Mijn sterrenkaart'),
    el('p', { class: 'ligne-noel' }, el('span', { lang: 'nl' }, 'Groep:'), el('span', { class: 'trait-noel', lang: 'nl' }, groupe?.naam || '')),
    el('div', { class: 'brief-noel' }, lettre(), el('span', { class: 'nom-noel', lang: 'nl' }, 'brief'), caseVide('case pour le chiffre de la lettre')),
    el('div', { class: 'etoiles-noel' }, ...Object.keys(D.sterren).map((n) => el('div', { class: 'etoile-noel' }, etoile(n, false), el('span', { class: 'nom-noel', lang: 'nl' }, n), caseVide(`case pour le chiffre de l'étoile ${n}`)))),
    el('h2', { lang: 'nl' }, 'De rollen'),
    el('ul', { class: 'roles-noel' }, ...D.rollen.lijst.map((r) => el('li', {}, el('span', { class: 'icone-noel', 'aria-hidden': 'true' }, r.icoon), el('strong', { lang: 'nl' }, r.nl), el('span', {}, r.fr)))))];
}

// ---------- 3. Het woordenboek : les 12 objets de l'atelier + celui qui manque, par ordre alphabétique ----------
function pageWoordenboek() {
  const ids = [...D.enigme1.objets.map((o) => o.id), D.enigme1.antwoord.toLowerCase()].sort((a, b) => nom(a).localeCompare(nom(b), 'nl'));
  return [feuille(titre('Het woordenboek'), el('div', { class: 'mots-noel' }, ...ids.map((id) => {
    const [article, ...reste] = mot(id).nl.split(' ');
    return el('div', { class: 'mot-noel' }, dessin(id), el('p', { lang: 'nl' }, el('span', { class: 'article-noel' }, article), ' ', el('strong', {}, reste.join(' '))));
  })))];
}

// ---------- 4. Het codeboek van de elf : 6 mots utiles + 6 pièges, mélangés (liste du cahier de l'escape game, §9) ----------
const CODEBOEK = ['trui', 'zon', 'boot', 'lat', 'muts', 'auto', 'pen', 'fiets', 'schaar', 'boek', 'bus', 'trein'];
function pageCodeboek() {
  // Chaque image du message codé doit se trouver dans le woordenboek ou le codeboek.
  const connus = new Set([...D.enigme1.objets.map((o) => o.id), D.enigme1.antwoord.toLowerCase(), ...CODEBOEK]);
  D.enigme2.mots.flatMap((m) => m.beelden).concat(D.enigme2.voorbeeld).forEach((id) => { if (!connus.has(id)) erreurs.push(`L'image « ${id} » de l'énigme 2 n'est ni dans le woordenboek ni dans le codeboek.`); });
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
function pageWoordzoeker() {
  const e = D.enigme5;
  return [feuille(opdracht(e), titre(e.titel),
    el('p', { class: 'consigne-noel' }, el('span', { lang: 'nl' }, 'Zoek de woorden: → en ↓.'), ' ', el('span', {}, e.fr)),
    el('table', { class: 'zoeker-noel', 'aria-label': 'Grille de mots mêlés' }, el('tbody', {}, ...e.grille.map((ligne) => el('tr', {}, ...ligne.split('').map((l) => el('td', {}, l)))))),
    el('div', { class: 'a-trouver-noel' }, ...e.mots.map((m) => el('div', { class: 'mot-noel' }, dessin(m.toLowerCase()),
      el('p', { class: 'tirets-noel', 'aria-label': `${m.length} lettres` }, ...Array.from({ length: m.length }, () => el('span', {}, '')))))))];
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
// Pour chaque groupe : couverture, sterrenkaart, woordenboek, puis une feuille par « Opdracht N ».
function pageDossiers() {
  const sections = [[D.enigme2, pageCodeboek, 'Het codeboek van de elf'], [D.enigme3, pageLogique, D.enigme3.titel], [D.enigme5, pageWoordzoeker, D.enigme5.titel], [D.enigme6, pageKaart, 'De kaart van het Kerstdorp']].filter(([e]) => e.dossier);
  return D.groupes.flatMap((g, i) => [
    feuille(el('div', { class: 'couverture-noel' },
      el('p', { class: 'grand-noel', lang: 'nl' }, 'Van de Kerstman'), el('div', { class: 'image-couverture-noel' }, dessin(g.beeld)),
      el('h1', { lang: 'nl' }, g.naam), el('p', {}, `Groupe ${i + 1}`),
      el('h2', { lang: 'nl' }, 'In deze map'),
      el('ol', { class: 'inhoud-noel', lang: 'nl' }, el('li', {}, 'Mijn sterrenkaart'), el('li', {}, 'Het woordenboek'),
        ...sections.map(([e, , nom]) => el('li', {}, el('strong', {}, `Opdracht ${e.dossier}`), ` · ${nom}`))))),
    ...pageSterrenkaart(g), ...pageWoordenboek(), ...sections.flatMap(([, page]) => page()),
  ]);
}

// ---------- 9. Fiche solutions de l'enseignant (une page) ----------
const tableau = (entetes, lignes) => el('table', { class: 'solutions-noel' }, el('thead', {}, el('tr', {}, ...entetes.map((t) => el('th', { scope: 'col' }, t)))), el('tbody', {}, ...lignes.map((l) => el('tr', {}, ...l.map((c) => el('td', {}, c))))));
const FLECHES = { rechts: '→', onder: '↓', links: '←', boven: '↑' };
function pageSolutions() {
  const etoileTxt = (n) => `${n} = ${D.sterren[n].getal}`;
  const e6 = D.enigme6;
  const etapes = [
    ['Accueil (lettre)', '—', D.accueil.antwoord, D.accueil.secours],
    [`1. ${D.enigme1.titel}`, etoileTxt(D.enigme1.ster), D.enigme1.antwoord, D.enigme1.secours],
    [`2. ${D.enigme2.titel}`, etoileTxt(D.enigme2.ster), D.enigme2.mots.map((m) => m.antwoord).join(' · '), D.enigme2.secours],
    [`3. ${D.enigme3.titel}`, etoileTxt(D.enigme3.ster), Object.entries(D.enigme3.oplossing).map(([k, c]) => `${k} → ${c}`).join(' · '), D.enigme3.secours],
    [`4. ${D.enigme4.titel}`, etoileTxt(D.enigme4.ster), `stal ${D.enigme4.antwoord}`, D.enigme4.secours],
    [`5. ${D.enigme5.titel}`, etoileTxt(D.enigme5.ster), D.enigme5.antwoord, D.enigme5.secours],
    [`6. ${e6.titel}`, etoileTxt(e6.ster), `${e6.etappes.map((x) => `${FLECHES[x.richting]} ${x.antwoord}`).join(', ')} → maison ${e6.antwoord}`, e6.secours],
    [D.finale.titel, '—', 'code de la variante (ci-dessous)', D.finale.secours],
  ];
  const variantes = Object.entries(D.finale.berichten).map(([v, b]) => [v, b.sterren.join(', '), codeFinal(v), D.groupes.map((g, i) => (g.variante === v ? `${i + 1}. ${g.naam}` : '')).filter(Boolean).join(' · ')]);
  return [feuille(titre('Solutions (Meester Noé)', false),
    tableau(['Étape', 'Étoile', 'Réponse', 'Secours'], etapes),
    el('h2', {}, 'Code final de la kist'),
    tableau(['Variante', 'Étoiles citées', 'Code', 'Groupes'], variantes),
    el('p', {}, `Mot secret du diplôme : `, el('strong', {}, D.motSecret), `. Page enseignant : maitre.html, code ${D.pin}.`),
    el('p', { class: 'petit-noel' }, `Énigme 2, mot 4 : on lit de droite à gauche. Énigme 6 : départ en (1,1), chemin ${chemin().map(([r, c]) => `(${r},${c})`).join(' → ')} ; autres maisons ${e6.huizen.filter(([, , n]) => n !== Number(e6.antwoord)).map(([r, c, n]) => `(${r},${c}) = ${n}`).join(', ')}.`))];
}

// Énigme 6 : les cases d'arrêt du chemin, depuis la slee en (1,1). Vérifie le plan : aucune maison sur le chemin, la bonne au bout.
const PAS = { rechts: [0, 1], onder: [1, 0], links: [0, -1], boven: [-1, 0] };
function chemin() {
  const e6 = D.enigme6, arrets = [[1, 1]];
  for (const x of e6.etappes) {
    const [r, c] = arrets.at(-1), [dr, dc] = PAS[x.richting], n = Number(x.antwoord);
    arrets.push([r + dr * n, c + dc * n]);
  }
  const maison = (r, c) => e6.huizen.find(([hr, hc]) => hr === r && hc === c)?.[2];
  arrets.slice(1, -1).forEach(([r, c]) => { if (maison(r, c) !== undefined) erreurs.push(`Énigme 6 : une maison est sur le chemin, en (${r},${c}).`); });
  const [r, c] = arrets.at(-1);
  if (String(maison(r, c)) !== e6.antwoord) erreurs.push(`Énigme 6 : le chemin arrive en (${r},${c}), mais la maison ${e6.antwoord} n'y est pas.`);
  return arrets;
}

const PAGES = { qr: pageQR, sterrenkaart: pageSterrenkaart, woordenboek: pageWoordenboek, codeboek: pageCodeboek, logique: pageLogique, woordzoeker: pageWoordzoeker, kaart: pageKaart, dossiers: pageDossiers, solutions: pageSolutions };

const imprimer = el('button', { type: 'button', class: 'bouton-noel' }, el('span', { 'aria-hidden': 'true' }, '🖨️ '), 'Imprimer');
imprimer.addEventListener('click', () => window.print());
const barre = el('nav', { class: 'barre-noel' }, el('a', { href: 'index.html', class: 'bouton-noel retour-noel' }, '← Toutes les pages'), imprimer);
const feuilles = PAGES[document.body.dataset.page]();
const zone = document.querySelector('main');
zone.replaceChildren(barre, ...(erreurs.length ? [el('div', { class: 'erreurs', role: 'alert' }, el('p', {}, el('strong', {}, 'À corriger dans donnees.js :')), el('ul', {}, ...[...new Set(erreurs)].map((t) => el('li', {}, t))))] : []), ...feuilles);
