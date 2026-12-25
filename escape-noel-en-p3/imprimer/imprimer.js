// Pages à imprimer de l'escape game anglais P3 (copie de escape-noel/imprimer/imprimer.js, 2026-12-14 ; version longue seulement). Une seule page HTML par feuille ;
// <body data-page="…"> dit laquelle construire. Tout vient de ../donnees.js : rien à changer ici.
import { el } from '../../js/outils.js?v=1c477f7f';
import { DONNEES as D } from '../donnees.js?v=1c477f7f';
import { etoile, svg, etape, getal, reponses, etapes, etoilesJeu, bericht, objetsAtelier } from '../commun.js?v=1c477f7f';
import { enfant, renne, sapinBoules, coffre } from '../../escape-noel/dessins.js?v=1c477f7f';
import { cheminQR } from '../../escape-noel/imprimer/qr.js?v=1c477f7f';
import { TRAIT, caseVide, feuilleSimple, feuille, titre, fleche } from '../../escape-noel/imprimer/decor.js?v=1c477f7f';

// Version courte (30 à 40 minutes, demandée le 2026-12-13) : « ?court=1 » à l'adresse de la page (qr, dossiers, solutions, sterrenkaart).
const COURT = new URLSearchParams(location.search).get('court') === '1';
// Version papier, sans tablette (demandée le 2026-12-13) : « ?papier=1 » (dossiers, solutions). Version longue ; Meester Noé vérifie chaque réponse.
const PAPIER = !COURT && new URLSearchParams(location.search).get('papier') === '1';
const VERSION = COURT ? ' · version courte' : PAPIER ? ' · version papier' : '';
const erreurs = [];
const mot = (id) => {
  if (!D.woorden[id]) erreurs.push(`Le mot « ${id} » manque dans la liste « woorden » de donnees.js.`);
  return D.woorden[id] || { nl: id, emoji: '?' };
};
const nom = (id) => mot(id).en.split(' ').pop(); // « de ster » → « ster »

// Emoji qui sortent en carré noir dans le PDF (vu le 2026-12-11) : version en traits noirs.
const EMOJI_PAPIER = { '✂️': '✂︎' };
// Image Gemini (../images/<id>.png), sinon le dessin provisoire.
function dessin(id) {
  const w = mot(id);
  const img = el('img', { src: `../images/${id}.png`, alt: w.en, class: 'dessin-noel' });
  img.addEventListener('error', () => img.replaceWith(el('span', { class: 'emoji-noel', role: 'img', 'aria-label': w.en }, EMOJI_PAPIER[w.emoji] || w.emoji)), { once: true });
  return img;
}
// Onglet « Opdracht N » en haut d'une feuille du dossier (« dossier: N » dans donnees.js).
const opdracht = (e) => (e.dossier ? el('p', { class: 'opdracht-noel', lang: 'en' }, `${D.textes.opdracht} ${e.dossier}`) : '');
// Version papier : « Opdracht N » et le nom du groupe en haut de chaque feuille (chaque groupe a ses réponses : ne pas mélanger).
const tetePapier = (n, groupe) => el('div', { class: 'ligne-opdracht-noel' }, n ? el('p', { class: 'opdracht-noel', lang: 'en' }, `Opdracht ${n}`) : el('span'), el('span', { lang: 'en' }, groupe.naam));
// Cases où le groupe écrit sa réponse (une par lettre ou chiffre), à montrer à Meester Noé.
const reponse = (n, texte = 'Antwoord:') => el('p', { class: 'reponse-papier-noel' }, el('strong', { lang: 'en' }, texte), ...Array.from({ length: n }, () => caseVide('case à remplir')));
const parole = (texte, qui = 'kerstman') => el('div', { class: 'parole-papier-noel' }, el('span', { class: 'qui-papier-noel' }, dessin(qui)), el('p', { lang: 'en' }, texte));

// ---------- Petits dessins (traits noirs, lisibles en noir et blanc) ----------
const huis = (n) => svg('0 0 100 100', `<path d="M6 40L50 6l44 34" fill="#fff" stroke="${TRAIT}" stroke-width="6" stroke-linejoin="round"/><rect x="14" y="38" width="72" height="56" fill="#fff" stroke="${TRAIT}" stroke-width="6"/><rect x="28" y="44" width="44" height="50" fill="#fff" stroke="${TRAIT}" stroke-width="5"/><text x="50" y="86" text-anchor="middle" font-size="44" font-weight="700" fill="${TRAIT}">${n}</text>`, `maison ${n}`);
const sapinDecor = () => svg('0 0 100 100', `<path d="M50 8L80 70H20z" fill="#fff" stroke="${TRAIT}" stroke-width="6" stroke-linejoin="round"/><path d="M28 52h44M36 34h28" stroke="${TRAIT}" stroke-width="4"/><rect x="43" y="70" width="14" height="18" fill="#fff" stroke="${TRAIT}" stroke-width="5"/>`, 'sapin');
const lettre = () => svg('0 0 100 70', `<rect x="6" y="6" width="88" height="58" rx="6" fill="#fff" stroke="${TRAIT}" stroke-width="6"/><path d="M8 10l42 30 42-30" fill="none" stroke="${TRAIT}" stroke-width="6" stroke-linejoin="round"/>`, 'la lettre');
// Décor des feuilles (cadre, houx, flocons, coloriage) : decor.js, commun avec la version P5-P6.

// ---------- 1. Cartes QR (8 par feuille A4) ----------
function codeQR(nomCarte, adresse) {
  const { taille, chemin } = cheminQR(adresse);
  const code = svg(`0 0 ${taille} ${taille}`, `<rect width="${taille}" height="${taille}" fill="#fff"/><path d="${chemin}" fill="#000"/>`, `Code QR : ${nomCarte}`);
  code.setAttribute('shape-rendering', 'crispEdges');
  code.classList.add('qr-noel');
  return code;
}
// L'adresse à taper quand le code QR ne marche pas (demandé par l'enseignant le 2026-12-14) : l'écran propose alors les 6 groupes.
const ADRESSE_COURTE = D.adresse.replace(/^https:\/\//, '');
// Dans la colonne étroite du QR, l'adresse ne se coupe qu'après un « / » (un tiret en fin de ligne tromperait au moment de taper).
const morceauxAdresse = () => ADRESSE_COURTE.split(/(?<=\/)/).flatMap((m) => [el('span', { class: 'sans-coupure' }, m), el('wbr')]);
const adresseGroupe = (g, i) => `${D.adresse}?groupe=${i + 1}&v=${g.variante}${COURT ? '&court=1' : ''}`;
function carteQR(nomCarte, adresse, image, detail) {
  return el('div', { class: 'carte-qr-noel' }, el('div', { class: 'carte-tete-noel' }, image, el('strong', { lang: 'en' }, nomCarte)), codeQR(nomCarte, adresse), el('p', { class: 'petit-noel' }, detail));
}
function pageQR() {
  const cartes = D.groupes.map((g, i) => carteQR(g.naam, adresseGroupe(g, i), dessin(g.beeld), `Groupe ${i + 1} · variante ${g.variante}${VERSION}`));
  cartes.push(carteQR('RESET', `${D.adresse}reset.html`, el('span', { class: 'emoji-noel', 'aria-hidden': 'true' }, '🔄'), `Carte de ${D.textes.meester} : remet la tablette anglaise à zéro. Sans code QR : ${ADRESSE_COURTE}`));
  const feuilles = [];
  for (let i = 0; i < cartes.length; i += 8) {
    feuilles.push(feuilleSimple(i ? '' : el('p', { class: 'consigne-noel' }, 'Découpez le long des pointillés. Gardez la carte RESET sur vous.'), el('div', { class: 'grille-qr-noel' }, ...cartes.slice(i, i + 8))));
  }
  return feuilles;
}

// ---------- 2. Mijn sterrenkaart ----------
// Version papier : le rôle de la tablette devient celui qui va montrer la réponse à Meester Noé.
const ROL_PAPIER = { icoon: '🏃', en: 'De boodschapper', fr: 'montre la réponse à Meester Noé' };
// Dans un dossier (`i` = numéro du groupe - 1), elle sert aussi de couverture : image, nom et code QR du groupe en haut (6 feuilles par dossier, demandé le 2026-12-13).
function pageSterrenkaart(groupe, i) {
  const tete = i === undefined
    ? el('p', { class: 'ligne-noel' }, el('span', { lang: 'en' }, D.textes.groep), el('span', { class: 'trait-noel', lang: 'en' }, groupe?.naam || ''))
    : el('div', { class: 'tete-dossier-noel' }, el('div', { class: 'image-tete-noel' }, dessin(groupe.beeld)),
      el('div', {}, el('p', { lang: 'en' }, D.textes.vanKerstman), el('p', { class: 'nom-groupe-noel', lang: 'en' }, groupe.naam), el('p', { class: 'petit-noel' }, `Groupe ${i + 1}${VERSION}`)),
      PAPIER ? '' : el('div', { class: 'qr-tete-noel' }, codeQR(groupe.naam, adresseGroupe(groupe, i)), el('p', { class: 'petit-noel' }, 'Scannez ce code avec la tablette.'), el('p', { class: 'petit-noel' }, 'Sans code QR : tapez ', ...morceauxAdresse(), ` et touchez « ${groupe.naam} ».`)));
  return [feuille(tete, titre(D.textes.sterrenkaart),
    el('div', { class: 'brief-noel' }, lettre(), el('span', { class: 'nom-noel', lang: 'en' }, D.textes.brief), caseVide('case pour le chiffre de la lettre')),
    el('div', { class: 'etoiles-noel' }, ...etoilesJeu(COURT).map((n) => el('div', { class: 'etoile-noel' }, etoile(n, false), el('span', { class: 'nom-noel', lang: 'en' }, D.sterren[n].naam), caseVide(`case pour le chiffre de l'étoile ${n}`)))),
    el('h2', { lang: 'en' }, D.textes.rollen),
    el('ul', { class: 'roles-noel' }, ...(PAPIER ? [ROL_PAPIER, ...D.rollen.lijst.slice(1)] : D.rollen.lijst).map((r) => el('li', {},el('span', { class: 'icone-noel', 'aria-hidden': 'true' }, r.icoon), el('strong', { lang: 'en' }, r.en), el('span', {}, r.fr)))))];
}

// ---------- 3. Het woordenboek : les 12 objets de l'atelier + celui qui manque + les mots du woordzoeker, par ordre alphabétique ----------
// Les mots à étoile du woordzoeker (neus, gans…) sont mélangés aux autres (demandé le 2026-12-13) : seul KERSTSOK a 8 lettres, comme le cadenas de l'énigme 1.
function pageWoordenboek() {
  const ids = [...new Set([...D.enigme1.objets.map((o) => o.id), D.enigme1.antwoord, ...D.enigme5.mots].map((x) => x.toLowerCase()))].sort((a, b) => nom(a).localeCompare(nom(b), 'en'));
  return [feuille(titre(D.textes.woordenboek), el('div', { class: 'mots-noel woordenboek-noel' }, ...ids.map((id) => {
    const [article, ...reste] = mot(id).en.includes(' ') ? mot(id).en.split(' ') : ['', mot(id).en]; // « Santa » : pas d'article
    return el('div', { class: 'mot-noel' }, dessin(id), el('p', { lang: 'en' }, el('span', { class: 'article-noel' }, article), ' ', el('strong', {}, reste.join(' '))));
  })))];
}

// ---------- 4. Het codeboek van de elf : 6 mots utiles + 6 pièges, mélangés (liste du cahier de l'escape game, §9) ----------
// vis, wortel, huis ajoutés le 2026-12-13 pour les woordzoekers des groupes D, E, F (ZEVEN, TWEE, ACHT).
const CODEBOEK = D.codeboek; // la liste est dans donnees.js
function pageCodeboek() {
  // Chaque image du message codé doit se trouver dans le woordenboek ou le codeboek.
  const connus = new Set([...D.enigme1.objets.map((o) => o.id), D.enigme1.antwoord.toLowerCase(), ...CODEBOEK]);
  // Le woordenboek contient aussi les mots du woordzoeker de la variante A (neus, gans…).
  const dansWoordenboek = (id) => connus.has(id) || D.enigme5.mots.includes(id.toUpperCase());
  for (const v of Object.keys(D.finale.berichten)) {
    etape('enigme2', v).mots.flatMap((m) => m.beelden).concat(D.enigme2.voorbeeld).forEach((id) => { if (!dansWoordenboek(id)) erreurs.push(`L'image « ${id} » de l'énigme 2 (variante ${v}) n'est ni dans le woordenboek ni dans le codeboek.`); });
    etape('enigme5', v).etoiles.forEach((m) => { if (!dansWoordenboek(m.toLowerCase())) erreurs.push(`Le mot à étoile « ${m} » (variante ${v}) n'est ni dans le woordenboek ni dans le codeboek.`); });
  }
  return [feuille(opdracht(D.enigme2), titre(D.textes.codeboek), el('div', { class: 'mots-noel' }, ...CODEBOEK.map((id) => el('div', { class: 'mot-noel' }, dessin(id), el('p', { lang: 'en' }, el('strong', {}, nom(id)))))))];
}

// ---------- 5. Grille logique : prénoms en lignes, cadeaux en colonnes, sans portraits ----------
// Version papier : les indices du groupe au-dessus de la grille et le portrait de chaque enfant (sur la tablette, ils sont à l'écran).
function pageLogique(groupe) {
  const papier = PAPIER && groupe;
  const e = papier ? etape('enigme3', groupe.variante) : D.enigme3;
  return [feuille(papier ? tetePapier(3, groupe) : opdracht(e), titre(e.titel),
    papier ? el('ol', { class: 'aanwijzingen-papier-noel' }, ...e.aanwijzingen.map((a) => el('li', { lang: 'en' }, a.en))) : '',
    el('p', { class: 'consigne-noel legende-noel' }, el('span', { lang: 'en' }, D.textes.ja), el('span', { lang: 'en' }, e.geen)),
    el('table', { class: `logique-noel${papier ? ' papier-noel' : ''}` },
      el('thead', {}, el('tr', {}, el('td', {}), ...e.cadeaus.map((id) => el('th', { scope: 'col' }, dessin(id), el('span', { lang: 'en' }, nom(id)))))),
      el('tbody', {}, ...e.kinderen.map((k) => el('tr', {}, el('th', { scope: 'row', lang: 'en' }, papier ? enfant(k.kenmerk, k.naam) : '', k.naam), ...e.cadeaus.map(() => el('td', {})))))))];
}

// ---------- 6. De woordzoeker : la grille exacte + les mots en images, un tiret par lettre ----------
// Une grille par groupe (sa variante) ; sans groupe (page seule) : les grilles de tous les groupes.
// Les mots à étoile portent ★1 à ★5 : la consigne ne dit pas pourquoi, c'est l'énigme (demandé le 2026-12-13).
function pageWoordzoeker(groupe) {
  if (!groupe) return D.groupes.flatMap((g) => pageWoordzoeker(g));
  const e = etape('enigme5', groupe.variante);
  const grille = e.grilles[groupe.variante];
  if (!grille) erreurs.push(`Pas de grille « ${groupe.variante} » dans enigme5.grilles de donnees.js.`);
  return [feuille(el('div', { class: 'ligne-opdracht-noel' }, opdracht(e), el('span', { lang: 'en' }, groupe.naam)), titre(e.titel),
    el('p', { class: 'consigne-noel' }, el('span', { lang: 'en' }, e.zoek.en), ' ', el('strong', { class: 'sens-noel', 'aria-label': 'vers la droite, vers le bas, en diagonale' }, '→ ↓ ↘'), el('br'), el('span', { class: 'petit-noel' }, e.fr)),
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
    if (r === 1 && c === 1) return [dessin('sleigh'), el('span', { class: 'petit-noel', lang: 'en' }, D.textes.start)];
    if (maisons.has(`${r},${c}`)) return [huis(maisons.get(`${r},${c}`))];
    return decors.has(`${r},${c}`) ? [sapinDecor()] : [];
  };
  const nums = [1, 2, 3, 4, 5, 6];
  const exemple = el('div', { class: 'exemple-noel' },
    el('p', { lang: 'en' }, el('strong', {}, D.textes.voorbeeld)), fleche('rechts'), el('strong', { class: 'grand-noel' }, '2'),
    el('div', { class: 'bande-noel' }, el('span', {}, dessin('sleigh')), el('span', {}, el('span', { 'aria-hidden': 'true' }, '👣'), el('small', {}, '1')), el('span', {}, el('span', { 'aria-hidden': 'true' }, '👣'), el('small', {}, '2'))));
  return [feuille(opdracht(e), titre(D.textes.kaart), exemple,
    el('p', { class: 'consigne-noel petit-noel' }, 'On passe sur les sapins et les maisons.'),
    el('table', { class: 'kaart-noel', 'aria-label': 'Plan du village, 6 rangées et 6 colonnes' },
      el('thead', {}, el('tr', {}, el('td', {}), ...nums.map((c) => el('th', { scope: 'col' }, String(c))))),
      el('tbody', {}, ...nums.map((r) => el('tr', {}, el('th', { scope: 'row' }, String(r)), ...nums.map((c) => el('td', {}, ...contenu(r, c))))))))];
}

// ---------- 7 bis. Version papier (sans tablette, demandée le 2026-12-13) : ce que la tablette montrait, sur une feuille par étape ----------
const FLECHE_ROUGE = () => svg('0 0 300 70', '<polygon points="6,35 72,4 72,22 294,22 294,48 72,48 72,66" fill="#b91c1c" stroke="#000" stroke-width="5" stroke-linejoin="round"/>', 'Grande flèche vers la gauche');
function pageBrief(groupe) {
  const a = D.accueil;
  const neutre = { label: '', neus: 'rood', sjaal: 'geen', bel: 'nee' };
  return [feuille(tetePapier(0, groupe), titre('De brief van de Kerstman'), parole(a.hallo.en),
    el('div', { class: 'attelage-papier-noel' }, ...Array.from({ length: 4 }, () => renne(neutre)), el('span', {}, dessin('sleigh'))),
    parole(a.vraag.en), reponse(1))];
}
function pageAtelier(groupe) {
  const e = etape('enigme1', groupe.variante);
  return [feuille(tetePapier(1, groupe), titre(e.titel),
    el('div', { class: 'atelier-papier-noel' }, ...objetsAtelier(groupe.variante).map((o) => el('span', {}, dessin(o.id)))),
    parole(e.ontbreekt.en), el('p', { class: 'consigne-noel petit-noel' }, 'Cochez dans le woordenboek chaque objet que vous voyez ici.'), reponse(e.antwoord.length))];
}
function pageCodeElf(groupe) {
  const e = etape('enigme2', groupe.variante);
  return [feuille(tetePapier(2, groupe), titre(e.titel), parole(e.elf.en, 'elf'),
    el('p', { class: 'exemple-noel', lang: 'en' }, el('span', { class: 'mini-papier-noel' }, dessin(e.voorbeeld)), `${e.voorbeeld} → `, el('strong', { class: 'grand-noel' }, e.voorbeeld[0].toUpperCase())),
    el('ol', { class: 'rangees-papier-noel' }, ...e.mots.map((m) => el('li', {},
      m.pijl ? el('div', { class: 'fleche-papier-noel' }, FLECHE_ROUGE()) : '',
      el('div', { class: 'images-papier-noel' }, ...m.beelden.map((id) => el('span', {}, dessin(id)))),
      reponse(m.antwoord.length, '')))))];
}
function pageEcurie(groupe) {
  const e = etape('enigme4', groupe.variante);
  return [feuille(tetePapier(4, groupe), titre(e.titel), parole(e.bericht.en),
    el('ul', { class: 'stalles-papier-noel' }, ...e.stallen.map((s) => el('li', {}, renne(s), el('strong', { lang: 'en' }, s.label)))),
    reponse(1, 'Stal:'))];
}
function pageWeg(groupe) {
  const e = etape('enigme6', groupe.variante);
  return [feuille(tetePapier(6, groupe), titre('De weg van het elfje'), parole(e.elfje.en, 'elf'),
    el('ol', { class: 'etapes-papier-noel' }, ...e.etappes.map((x, k) => el('li', {},
      el('strong', { class: 'stap-papier-noel', lang: 'en' }, `Stap ${k + 1}`),
      el('div', {}, el('p', { lang: 'en' }, x.vraag.en),
        x.keuze ? el('div', { class: 'images-papier-noel' }, ...x.keuze.map((id) => el('span', {}, dessin(id)))) : '',
        x.keuze ? el('p', { class: 'petit-noel' }, 'Entourez la bonne image.') : '',
        x.vraag2 ? el('p', { lang: 'en' }, x.vraag2.en) : ''),
      x.sapin ? el('span', { class: 'sapin-papier-noel' }, sapinBoules()) : '',
      el('span', { class: 'fleche-etape-noel' }, fleche(x.richting)), caseVide('case pour le nombre')))),
    el('p', { class: 'consigne-noel petit-noel' }, 'Tracez chaque étape sur le plan (Opdracht 6).'),
    parole(e.vraag.en), reponse(1, 'Huis:'))];
}
function pageKist(groupe) {
  return [feuille(tetePapier(0, groupe), titre(D.finale.titel), el('div', { class: 'kist-papier-noel' }, coffre(false)),
    el('p', { class: 'consigne-noel' }, '📞 Le téléphone sonne !'), parole(bericht(groupe.variante).en), reponse(4, 'Code:'))];
}
// Dossier papier d'un groupe : 12 feuilles, dans l'ordre du jeu. Meester Noé garde les feuilles 3 à 12 et donne la suivante après chaque bonne réponse.
const PAGES_PAPIER = [pageSterrenkaart, pageWoordenboek, pageBrief, pageAtelier, pageCodeboek, pageCodeElf, pageLogique, pageEcurie, pageWoordzoeker, pageKaart, pageWeg, pageKist];

// ---------- 8. Les dossiers des groupes (remplacent les enveloppes, décidé le 2026-12-11) ----------
// Pour chaque groupe : sterrenkaart avec la couverture en haut (code QR du groupe), woordenboek, puis une feuille par « Opdracht N » :
// 6 feuilles, un nombre pair pour le recto verso (demandé le 2026-12-13).
// Version courte : seulement les feuilles de ses énigmes (4 feuilles : sterrenkaart, woordenboek, Opdracht 2 et 3).
function pageDossiers() {
  if (PAPIER) return D.groupes.flatMap((g, i) => PAGES_PAPIER.flatMap((page) => page(g, i)));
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
  const ligne = (titreEtape, secours, cellule) => [el('span', {}, el('strong', { lang: 'en' }, titreEtape), ...(PAPIER ? [] : [el('br'), `secours ${secours}`])), ...groupes.map(cellule)];
  const etoileCase = (n, v) => (D[n].ster ? el('span', { class: 'petit-noel' }, el('br'), `${D.sterren[D[n].ster].naam} = ${getal(D[n].ster, v)}`) : '');
  const lignes = [
    ligne(D.textes.deBrief, D.accueil.secours, () => D.accueil.antwoord),
    ...etapes(COURT).slice(1, -1).map((n, k) => ligne(`${k + 1}. ${D[n].titel}`, D[n].secours, ({ g, r }) => el('span', {}, r[n], etoileCase(n, g.variante)))),
    ligne(D.finale.titel, D.finale.secours, ({ g, r }) => el('span', {}, el('strong', { class: 'grand-noel' }, r.finale), el('br'), el('span', { class: 'petit-noel' }, bericht(g.variante).sterren.map((s) => D.sterren[s].naam).join(', ')))),
  ];
  return [feuilleSimple(titre(`Solutions (${D.textes.meester}) · anglais P3`, false),
    el('div', { class: 'solutions-groupes-noel' }, tableau(['Étape', ...D.groupes.map((g, i) => el('span', { lang: 'en' }, `${i + 1}. ${g.naam}`, el('br'), `variante ${g.variante}`))], lignes)),
    PAPIER
      ? el('p', {}, 'Version papier : le groupe vous montre sa réponse. Juste : dites le chiffre de l\'étoile (le groupe l\'écrit sur sa sterrenkaart) et donnez la feuille suivante. Fausse : « Pas encore. Essayez encore ! » Ordre des feuilles : brief, 1, 2 (codeboek puis les images), 3, 4, 5, 6 (plan puis les étapes), coffre.')
      : el('p', {}, `Mot secret du diplôme : `, el('strong', {}, D.motSecret), `. Page enseignant : maitre.html, code ${D.pin}.`),
    el('p', { class: 'petit-noel' }, `Énigme 2, mot 4 : on lit de droite à gauche.${COURT ? '' : ' Énigme 6 : départ sur le sleigh en (1,1), on ne compte pas la case où l\'on est.'} Le code du coffre : 4 (la lettre), puis les étoiles citées au téléphone.`))];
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
