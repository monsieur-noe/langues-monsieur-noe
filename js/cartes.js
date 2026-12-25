// Rubrique « Je découvre » : les cartes des mots (une à la fois), puis les phrases et les pistes à écouter.
// Une carte a deux faces : le « mot » néerlandais (avec son haut-parleur) et son « indice »
// (image, carré de couleur, texte en grand, ou à défaut le français). Cahier 7.3.
import { el, icone, LANGUES } from './outils.js?v=8008ed95';
import { couleurIndice, fichiersPresents, cheminSon } from './donnees.js?v=8008ed95';
import { creerLecteur, arreter } from './audio.js?v=8008ed95';
import { melanger, lienSuite } from './exercices.js?v=8008ed95';

export function cheminImage(mot, dossier) {
  return `${mot.dossier || dossier}images/${mot.image || `${mot.id}.png`}`;

}

// Dessin d'une phrase (ou d'une manche de « Mots en ordre ») : images/<id>.svg, montré au-dessus d'elle dans les exercices (2026-11-02).
export const cheminDessin = (x, dossier) => `${x.dossier || dossier}images/${x.id}.svg`;
// `alt` vide : la phrase est écrite juste dessous, et le dessin ne doit pas donner le mot qui manque.
export const dessinPhrase = (src) => (src ? el('img', { class: 'image', src, alt: '', loading: 'lazy' }) : '');

// Ce qui représente le mot. `images` = chemins d'images qui existent vraiment.
export function indice(mot, dossier, images) {
  const texte = mot.image.startsWith('texte:') ? mot.image.slice(6).trim() : '';
  if (texte) return { type: 'texte', texte };
  if (mot.image.startsWith('couleur:')) return { type: 'couleur', fond: couleurIndice(mot.image) };
  if (images.has(cheminImage(mot, dossier))) return { type: 'image', src: cheminImage(mot, dossier) };
  // Image prévue mais pas encore déposée, et français laissé vide : le mot plutôt qu'une face blanche.
  return { type: 'francais', texte: mot.francais || mot.mot };
}

function carre(fond, nom, langue) {
  const c = el('span', { class: 'carre', role: 'img', 'aria-label': nom, lang: langue });
  c.style.setProperty('--fond', fond); // propriété CSS, autorisée par la politique de sécurité (pas d'attribut style)
  return c;
}

// Points de coupure possibles (trait d'union « discret », U+00AD) entre syllabes, pour qu'un nom long passe sur
// deux lignes sur un petit téléphone sans réduire le texte sous 20 px. Règle simple : entre deux voyelles,
// on coupe avant la dernière consonne (boe-ken-tas, pen-nen-zak, vlieg-tuig), mais avant « st » ou « sch » (plak-stift, kap-stok).
// Jamais une seule lettre seule en bout de ligne ; le navigateur ne coupe que si le mot ne tient pas.
const VOYELLE = /[aeiouyàâäéèêëïîôöüû]/i;
// Anglais : les coupures ne se devinent pas, liste des mots longs du site (dictionnaire Oxford).
const ANGLAIS = ['ap-pe-tizer', 'bad-min-ton', 'basket-ball', 'break-fast', 'cauli-flower', 'choc-olate', 'class-room', 'favour-ite', 'eight-eenth', 'fif-teenth', 'four-teenth', 'nine-teenth', 'seven-teenth', 'six-teenth', 'thir-teenth', 'thir-tieth', 'twen-tieth', 'seven-teen', 'grand-father', 'grand-mother', 'grand-parents', 'green-grocer', 'heli-copter', 'light-ning', 'motor-cycle', 'Nether-lands', 'school-bag', 'Septem-ber', 'sharp-ener', 'step-father', 'step-mother', 'straw-berry', 'super-market', 'thunder-storm', 'volley-ball', 'Wednes-day', 'cup-board', 'col-oured', 'six-teen', 'fif-teen', 'four-teen', 'thir-teen', 'nine-teen', 'eight-een', 'Febru-ary', 'Novem-ber', 'Decem-ber', 'Satur-day', 'Thurs-day', 'trou-sers', 'scis-sors', 'bis-cuits', 'foot-ball', 'base-ball', 'teach-er', 'butch-er'];
export function coupures(mot, langue = 'nl') {
  if (langue === 'en') return ANGLAIS.reduce((m, a) => m.replace(a.replaceAll('-', ''), a.replaceAll('-', '\u00ad')), mot);
  if (langue !== 'nl' && langue !== 'fr') return mot; // règle du néerlandais et du français 
  const nombre = langue === 'nl' && mot.match(/^(.+)(en|ën)(.+)(tig)$/); // negen-en-veer-tig, drie-ën-twin-tig
  if (nombre) return nombre.slice(1).join('\u00ad');
  const groupes = mot.match(/[aeiouyàâäéèêëïîôöüû]+|[^aeiouyàâäéèêëïîôöüû]+/gi) || [mot];
  let sortie = '';
  let lettres = 0;
  let lues = 0;
  const suite = (k) => mot.slice(k).match(/^[^\s'’.-]*/)[0].length;
  groupes.forEach((g, k) => {
    const entre = k > 0 && k < groupes.length - 1 && !VOYELLE.test(g) && /^[a-z]+$/i.test(g);
    const position = lues;
    lues += g.length;
    if (!entre) { sortie += g; lettres = /[\s'’-]/.test(g) ? g.length - 1 - Math.max(...[' ', "'", '’', '-'].map((x) => g.lastIndexOf(x))) : lettres + g.length; return; }
    let coupe = g.length - 1;
    const fin = g.toLowerCase();
    if (g.length >= 3 && fin.endsWith('sch')) coupe = g.length - 3;
    else if (langue === 'nl' ? g.length >= 3 && fin.endsWith('st') : /(?:gn|ph|th)$/.test(fin)) coupe = g.length - 2;
    else if (/(?:[bcdfgkptv]r|[bcfgkp]l|ch)$/.test(fin)) coupe = g.length - 2; // ge-kruld, mer-cre-di
    const avant = lettres + coupe; // lettres du mot avant la coupure (« 's avonds » : on compte depuis « avonds »)
    const apres = suite(position + coupe);
    const ok = avant >= 2 && apres >= 2;
    sortie += ok ? `${g.slice(0, coupe)}­${g.slice(coupe)}` : g;
    lettres += g.length;
  });
  return sortie;
}

// Face « mot » : le mot néerlandais et son bouton d'écoute, rien d'autre (ni couleur, ni image).
function faceMot(mot, langue, son) {
  return el('div', { class: 'face' }, el('span', { class: 'mot', lang: langue }, mot.mot), son);
}

// Ce qui représente le mot (image, carré de couleur, texte en grand ou français) ; servi aussi aux exercices.
// `langue` : le texte de remplacement est le mot étranger, lu avec le bon accent.
// `question` : image d'un énoncé dont le mot est la réponse ; les lecteurs d'écran ne doivent pas la souffler (v1.84).
export function visuel(mot, ind, langue, question = false) {
  const nom = question ? 'image de la question' : mot.mot;
  const lang = question ? 'fr' : langue;
  // `lazy` : une image loin de l'écran ne se télécharge qu'à l'approche (moins de données).
  if (ind.type === 'image') return el('img', { class: 'image', src: ind.src, alt: nom, lang, loading: 'lazy' });
  if (ind.type === 'couleur') return carre(ind.fond, nom, lang);
  if (ind.type === 'texte') return el('span', { class: ind.texte.length <= 3 ? 'tuile court' : 'tuile' }, ind.texte);
  return el('span', { class: 'francais' }, coupures(ind.texte, 'fr'));
}

// Face « indice » : seulement ce qui représente le mot, jamais le mot lui-même.
// `avecFrancais` (ligne « cartes_francais: oui ») : le français sous le dessin.
function faceIndice(mot, ind, langue, avecFrancais) {
  return el('div', { class: 'face' }, visuel(mot, ind, langue),
    avecFrancais && ind.type !== 'francais' ? el('span', { class: 'francais sous-dessin' }, mot.francais) : '');
}

function cartes(mots, indices, dossier, langue, sons, indiceDabord, avecFrancais) {
  let index = 0;
  const zone = el('div', { class: 'zone-carte' });
  const compteur = el('p', { class: 'compteur', 'aria-live': 'polite' });
  const prec = el('button', { type: 'button', class: 'defile', 'aria-label': 'Carte précédente' }, icone('gauche'));
  const suiv = el('button', { type: 'button', class: 'defile', 'aria-label': 'Carte suivante' }, icone('droite'));
  const suite = lienSuite('entraine'); // chemin guidé (v1.84) : sous la dernière carte seulement

  function montrer(i) {
    const focusCarte = zone.contains(document.activeElement);
    const ancien = index;
    index = Math.min(Math.max(i, 0), mots.length - 1);
    const mot = mots[index];
    const chemin = cheminSon(mot, dossier);
    // Sur les cartes, le bouton d'écoute seul : un mot dure une seconde, une barre n'y servirait pas.
    const recto = faceMot(mot, langue, sons.has(chemin) ? creerLecteur(chemin, { nom: mot.mot, avecBarre: false }) : '');
    const verso = faceIndice(mot, indices[index], langue, avecFrancais);
    const [avant, arriere] = indiceDabord ? [verso, recto] : [recto, verso];
    avant.classList.add('avant');
    arriere.classList.add('arriere');
    // Seule la face visible se lit et se touche (lecteurs d'écran, clavier).
    const cacher = (face, oui) => { face.inert = oui; face.setAttribute('aria-hidden', oui); };
    cacher(arriere, true);
    const tourner = el('button', { type: 'button', class: 'coin', 'aria-label': 'Retourner la carte', 'aria-pressed': 'false' }, icone('tourner'));
    const carte = el('div', { class: 'carte' }, avant, arriere, tourner);
    if (index !== ancien) carte.classList.add(index > ancien ? 'vient-droite' : 'vient-gauche'); // glissement (CSS)
    // Toucher n'importe où sur la carte la retourne ; le lecteur audio, lui, joue le son.
    carte.addEventListener('click', (e) => {
      if (e.target.closest('.lecteur-audio')) return;
      const retournee = carte.classList.toggle('retournee');
      tourner.setAttribute('aria-pressed', retournee);
      cacher(avant, retournee);
      cacher(arriere, !retournee);
    });
    arreter(); // le son de la carte précédente s'arrête avec elle
    zone.replaceChildren(carte);
    compteur.textContent = `${index + 1} / ${mots.length}`;
    prec.disabled = index === 0;
    suiv.disabled = index === mots.length - 1;
    if (suite) suite.hidden = !suiv.disabled;
    // Au clavier, le focus ne doit pas se perdre (carte remplacée, ou flèche désactivée au bout de la liste).
    if (focusCarte) tourner.focus();
    if (prec.disabled && document.activeElement === prec) suiv.focus();
    if (suiv.disabled && document.activeElement === suiv) prec.focus();
  }

  prec.addEventListener('click', () => montrer(index - 1));
  suiv.addEventListener('click', () => montrer(index + 1));
  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.matches('input')) return; // les flèches de la barre audio servent à la barre
    if (e.key === 'ArrowLeft') montrer(index - 1);
    if (e.key === 'ArrowRight') montrer(index + 1);
  });
  montrer(0);
  return el('div', { class: 'cartes' }, zone, el('div', { class: 'navigation' }, prec, compteur, suiv), suite);
}

// Les deux sens de révision, gardés dans l'adresse (?sens=indice), comme les rubriques.
function choixSens(indiceDabord, avecVisuel, langue) {
  const lien = (sens, nom, ic) => {
    const params = new URLSearchParams(location.search);
    if (sens) params.set('sens', sens); else params.delete('sens');
    return el('a', { class: 'seg', href: `?${params}`, 'aria-current': (sens === 'indice') === indiceDabord && 'page' }, icone(ic), nom);
  };
  return el('nav', { class: 'segments sens', 'aria-label': 'Sens des cartes' },
    lien('', `${LANGUES.find((l) => l.code === langue).francais} d'abord`, 'bulle'),
    lien('indice', avecVisuel ? 'Image d\'abord' : 'Français d\'abord', avecVisuel ? 'image' : 'oeil'));
}

// Listes de « Je découvre » (lignes « liste: ») : un bouton par liste, puis « Tout ». Gardé dans l'adresse (?liste=1, 2… ou tout).
function choixListe(listes, actif) {
  const lien = (valeur, nom) => {
    const params = new URLSearchParams(location.search);
    params.set('liste', valeur);
    return el('a', { class: 'seg', href: `?${params}`, 'aria-current': valeur === actif && 'page' }, nom);
  };
  return el('nav', { class: 'segments sens', 'aria-label': 'Choix de la liste' },
    ...listes.map((nom, k) => lien(String(k + 1), nom)), lien('tout', 'Tout'));
}

function traduction(texte, quoi) {
  return el('details', { class: 'traduction' },
    el('summary', {}, icone('oeil'), quoi),
    el('p', {}, texte));
}

function phrases(liste, dossier, langue, sons) {
  return el('section', { class: 'bloc' },
    el('h2', {}, 'Les phrases'),
    el('ul', { class: 'phrases' }, ...liste.map((p) => {
      const chemin = cheminSon(p, dossier);
      return el('li', {},
        el('div', { class: 'ligne' },
          el('p', { lang: langue }, p.phrase),
          sons.has(chemin) ? creerLecteur(chemin, { nom: p.phrase }) : ''),
        traduction(p.francais, 'Voir en français'));
    })));
}

// Piste entière (exemple : « Savoir se présenter ») : le lecteur large, avec « ⟲ 5 s ».
function piste(p, dossier, langue, sons) {
  const chemin = cheminSon(p, dossier);
  const enfants = [el('h3', {}, p.titre)];
  if (sons.has(chemin)) enfants.push(creerLecteur(chemin, { nom: p.titre, large: true }));
  if (p.texte) {
    enfants.push(el('details', { class: 'traduction' },
      el('summary', {}, icone('oeil'), 'Voir le texte'),
      el('p', { lang: langue }, p.texte),
      p.francais ? el('p', { class: 'fr' }, p.francais) : ''));
  }
  return el('div', { class: 'piste' }, ...enfants);
}

// Cherche quels audios et images du chapitre existent (plus d'autres chemins), et l'indice de chaque mot.
export async function chercherFichiers(donnees, dossier, autres = []) {
  const { mots, phrases, pistes, dictees, ordre = [] } = donnees;
  const audios = [...mots, ...phrases, ...pistes, ...dictees.filter((d) => !d.dates)].map((x) => cheminSon(x, dossier));
  // Les images ne sont cherchées que pour les mots sans « texte: » ni « couleur: ».
  const images = mots.filter((m) => !/^(texte|couleur):/.test(m.image)).map((m) => cheminImage(m, dossier));
  const dessins = [...phrases, ...ordre].map((x) => cheminDessin(x, dossier));
  const presents = await fichiersPresents([...audios, ...images, ...dessins, ...autres]);
  return { presents, indices: mots.map((m) => indice(m, dossier, presents)) };
}

export async function afficherDecouvre(conteneur, donnees, dossier, langue, indiceDabord) {
  // Chapitre de révision (« reprend: ») : cartes et phrases de tous les chapitres mélangées (demande du 2026-10-28).
  const melange = (l) => (donnees.reprend?.length ? melanger(l) : l);
  // Phrases avec « cartes: » : cartes de leur liste, sans image, au lieu du bloc « Les phrases ».
  const enCartes = donnees.phrases.filter((p) => p.carte).map((p) => ({ ...p, mot: p.phrase, image: '', liste: p.carte }));
  const [mots, liste] = [melange([...donnees.mots, ...enCartes]), melange(donnees.phrases.filter((p) => !p.carte))];
  const { pistes } = donnees;
  const { presents, indices } = await chercherFichiers({ ...donnees, mots }, dossier);


  const parties = [];
  // Sans précision dans l'adresse, la première liste ; sans ligne « liste: », toutes les cartes comme avant.
  // L'ordre des lignes « liste: » de [mots] d'abord : une liste vide y réserve la place de cartes faites de phrases.
  const listes = [...new Set([...(donnees.listes ?? []), ...mots.map((m) => m.liste)])].filter((nom) => nom && mots.some((m) => m.liste === nom));
  const demandee = new URLSearchParams(location.search).get('liste');
  const actif = !listes.length || demandee === 'tout' ? 'tout' : (listes[demandee - 1] ? demandee : '1');
  const dansListe = (x) => actif === 'tout' || x.liste === listes[actif - 1];
  if (mots.length) {
    parties.push(choixSens(indiceDabord, indices.some((i) => i.type !== 'francais'), langue));
    const garder = mots.map(dansListe);
    if (listes.length) parties.push(choixListe(listes, actif));
    parties.push(cartes(mots.filter((_, k) => garder[k]), indices.filter((_, k) => garder[k]), dossier, langue, presents, indiceDabord, donnees.cartes_francais === 'oui'));
  }
  // Une phrase sans liste s'affiche avec toutes les listes (demande du 2026-10-26).
  const phrasesVues = liste.filter((p) => !p.liste || dansListe(p));
  if (phrasesVues.length) parties.push(phrases(phrasesVues, dossier, langue, presents));
  // Une piste sans son ni texte n'a rien à montrer.
  const aEcouter = pistes.filter((p) => presents.has(cheminSon(p, dossier)) || p.texte);
  if (aEcouter.length) parties.push(el('section', { class: 'bloc' }, el('h2', {}, 'À écouter'), ...aEcouter.map((p) => piste(p, dossier, langue, presents))));
  conteneur.replaceChildren(...parties);
}
