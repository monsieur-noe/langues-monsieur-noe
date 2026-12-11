// Espace enseignant (cahier 7.16) : tout ce qui sert à l'enseignant, rangé en cinq parties.
// « Un chapitre » : l'essayer, son état, ses mots secrets, ses sons. « Tout vérifier » : une ligne par chapitre.
// « Tout voir » : le héros, les récompenses jour par jour, les boss et arènes. « Saisons et fêtes » et « Liens utiles ».
// Les vérifications sont celles de la page de contrôle (7.6). Rien n'est enregistré : les choix sont dans l'adresse.
import { lireCatalogue, lireChapitre, chargerTexte, cheminChapitre } from './donnees.js?v=7265656f';
import { el, parametre, icone, LANGUES } from './outils.js?v=7265656f';
import { controlerChapitre, sectionFetes, pastille, NOMS } from './page-controle.js?v=7265656f';
import { PIECES, normaliser, dessinerHeros, dessinerDecor, porterFete, NOMS_CHAPEAUX } from './heros.js?v=7265656f';
import { PALIERS } from './flammes.js?v=7265656f';
import { dessin as motif, OBJET_BOSS } from './saisons.js?v=7265656f';

const RACINE = '../';
const ONGLETS = [
  { id: 'chapitre', nom: 'Un chapitre' },
  { id: 'voir', nom: 'Tout voir' },
  { id: 'tout', nom: 'Tout vérifier' },
  { id: 'fetes', nom: 'Saisons et fêtes' },
  { id: 'liens', nom: 'Liens utiles' },
];
const RESUMES = { ok: 'Tout va bien.', attention: 'Quelque chose est à vérifier.', erreur: 'Quelque chose est à corriger.' };

const nomLangue = (code) => LANGUES.find((l) => l.code === code)?.francais || code;
const nomAnnee = (a) => (a === 'grammaire' ? 'Grammaire' : a.toUpperCase());
const adresse = (c) => `langue=${c.langue}&annee=${c.annee}&chapitre=${c.chapitre}`;
const nouvelOnglet = (href, texte, classe = 'action secondaire') => el('a', { class: classe, href, target: '_blank', rel: 'noopener noreferrer' }, texte);
const fiche = (titre, ...contenu) => el('section', { class: 'fiche' }, el('h2', {}, titre), ...contenu);

// Chapitres groupés par langue puis par année, dans l'ordre du catalogue.
function groupes(chapitres) {
  const g = new Map();
  for (const c of chapitres) {
    const cle = `${nomLangue(c.langue)} · ${nomAnnee(c.annee)}`;
    if (!g.has(cle)) g.set(cle, []);
    g.get(cle).push(c);
  }
  return g;
}

// « Un chapitre » : choix du chapitre, puis quatre fiches.
async function partieChapitre(zone, chapitres) {
  const choisi = chapitres.find((c) => c.langue === parametre('langue') && c.annee === parametre('annee') && c.chapitre === parametre('chapitre')) || chapitres[0];
  const choix = el('select', { id: 'choix-chapitre', class: 'ens-choix' }, ...[...groupes(chapitres)].map(([nom, liste]) =>
    el('optgroup', { label: nom }, ...liste.map((c) => el('option', { value: adresse(c), selected: c === choisi }, c.titre)))));
  choix.addEventListener('change', () => { location.search = `?onglet=chapitre&${choix.value}`; });
  zone.replaceChildren(el('label', { class: 'ens-etiquette', for: 'choix-chapitre' }, 'Chapitre'), choix, el('p', { class: 'aide' }, 'Vérification du chapitre…'));

  const page = `${RACINE}chapitre.html?${adresse(choisi)}`;
  const rubriques = [...(choisi.annee === 'grammaire' ? [['comprends', 'Je comprends']] : []),
    ['decouvre', 'Je découvre'], ['entraine', 'Je m\'entraîne'], ['verifie', 'Je vérifie'], ['joue', 'Je joue']];
  const essayer = fiche('Essayer comme un élève',
    el('p', { class: 'aide' }, 'Chaque lien s\'ouvre dans un nouvel onglet.'),
    el('div', { class: 'ens-liens' }, ...rubriques.map(([id, nom]) => nouvelOnglet(`${page}&rubrique=${id}`, nom))),
    el('h3', {}, 'Combat de boss'),
    el('div', { class: 'ens-liens' },
      nouvelOnglet(`${page}&rubrique=joue&jeu=boss`, 'Normal'),
      nouvelOnglet(`${page}&rubrique=joue&jeu=boss-difficile`, 'Difficile'),
      nouvelOnglet(`${page}&rubrique=joue&jeu=boss-expert`, 'Expert'),
      nouvelOnglet(`${page}&rubrique=joue&jeu=boss-expert-plus`, 'Expert+'),
      nouvelOnglet(`${page}&rubrique=joue&jeu=boss-expert&secret=1`, 'Boss secret')),
    el('h3', {}, 'Version sans son'),
    el('div', { class: 'ens-liens' }, nouvelOnglet(`${page}&muet=1`, 'Ouvrir sans son')));

  const r = await controlerChapitre(choisi);
  const etat = fiche('État du contenu',
    el('p', { class: 'ens-resume' }, pastille(r.etat), RESUMES[r.etat]), r.compteurs || '',
    el('ul', { class: 'constats' }, ...r.constats.map((k) => k.li)));
  const secrets = r.secrets ? fiche('Mots secrets', r.secrets) : '';
  const sons = r.ecoute ? fiche('Sons du chapitre', r.ecoute) : '';
  zone.replaceChildren(el('label', { class: 'ens-etiquette', for: 'choix-chapitre' }, 'Chapitre'), choix, essayer, etat, secrets, sons);
}

// « Tout vérifier » : une ligne par chapitre, les détails en la touchant.
async function partieTout(zone, catalogue) {
  zone.replaceChildren(el('p', { class: 'aide' }, `Vérification des ${catalogue.chapitres.length} chapitres… (une minute environ)`));
  const resultats = await Promise.all(catalogue.chapitres.map(async (c) => ({ c, r: await controlerChapitre(c) })));
  const compte = { ok: 0, attention: 0, erreur: 0 };
  resultats.forEach(({ r }) => { compte[r.etat] += 1; });
  const bilan = el('p', { class: 'ens-resume' }, ...['ok', 'attention', 'erreur'].flatMap((e) => [pastille(e), el('span', {}, String(compte[e]))]));
  const catalogueFaux = catalogue.erreurs.length ? el('section', { class: 'fiche' }, el('h2', {}, pastille('erreur'), ' Catalogue'),
    el('ul', {}, ...catalogue.erreurs.map((e) => el('li', {}, `contenu/catalogue.txt, ligne ${e.ligne} : ${e.message}`)))) : '';
  const parGroupe = [...groupes(resultats.map((x) => x.c))].map(([nom, liste]) => el('section', { class: 'fiche' }, el('h2', {}, nom),
    ...liste.map((c) => {
      const { r } = resultats.find((x) => x.c === c);
      return el('details', { class: 'ens-ligne' },
        el('summary', {}, pastille(r.etat), el('span', { class: 'ens-nom' }, c.titre)),
        r.compteurs || '',
        el('ul', { class: 'constats' }, ...r.constats.map((k) => k.li)),
        el('p', {}, el('a', { class: 'action secondaire', href: `?onglet=chapitre&${adresse(c)}` }, 'Ouvrir ce chapitre')));
    })));
  zone.replaceChildren(el('p', { class: 'aide' }, 'Touche un chapitre pour voir le détail.'), bilan, catalogueFaux, ...parGroupe);
}

// ---------- « Tout voir » : ce que les élèves peuvent voir ou gagner, rangé en trois vues ----------
const VUES = [{ id: 'heros', nom: 'Le héros' }, { id: 'recompenses', nom: 'Récompenses' }, { id: 'boss', nom: 'Boss et arènes' }];
const BASE = { ...normaliser({}), peau: 1, cheveux: 1 }; // le même héros partout (comme la planche de Claude)

// Un héros dessiné, avec son décor éventuel, et sa légende.
function figure(changes, legende) {
  const h = { ...BASE, ...changes };
  const cadre = el('div', { class: 'ens-heros' });
  cadre.innerHTML = dessinerDecor(h) + dessinerHeros(h);
  return el('figure', { class: 'ens-fig' }, cadre, el('figcaption', {}, legende));
}
// Quelques pièces se voient mieux avec une autre : le dessin sur un t-shirt de couleur, les cheveux sur des cheveux longs.
const AVEC = { cheveux: { coiffure: 3 }, motif: { couleur: 5 }, grandi: { compagnon: 1 }, couleurBas: { bas: 1 }, couleurChaussures: { chaussures: 4 } };
const legende = (ch) => (ch.gagne ? `${ch.nom} (${ch.gagne} j)` : ch.nom);

function vueHeros() {
  return [el('p', { class: 'aide' }, 'Tous les choix de « Mon héros ». Entre parenthèses : les jours de flammes qu\'il faut pour le gagner.'),
    ...PIECES.filter((p) => !p.recompense).map((p) => fiche(p.nom, el('div', { class: 'ens-figs' },
      ...p.choix.map((ch, i) => figure({ ...AVEC[p.cle], [p.cle]: i }, legende(ch))))))];
}

// Jour par jour : la flamme du palier et ce qui se gagne ce jour-là (d'après le record, §7.11 et §7.12).
function vueRecompenses() {
  const gains = PIECES.flatMap((p) => p.choix.map((ch, i) => ({ p, ch, i })).filter((x) => x.ch.gagne));
  const jours = [...new Set([...PALIERS.map((x) => x.n), ...gains.map((x) => x.ch.gagne)])].filter((n) => n > 1).sort((a, b) => a - b);
  return [el('p', { class: 'aide' }, 'Ce que l\'élève gagne, jour après jour de flammes (son record : rien ne se perd).'),
    ...jours.map((n) => {
      const palier = PALIERS.find((x) => x.n === n);
      const flamme = palier ? el('span', { class: `ens-flamme p${n}` }, icone('flamme'), palier.but) : '';
      const ce = gains.filter((x) => x.ch.gagne === n);
      return fiche(`${n} jours`, flamme, ce.length ? el('div', { class: 'ens-figs' }, ...ce.map(({ p, ch, i }) => (p.cle === 'danse'
        ? el('figure', { class: 'ens-fig ens-texte' }, el('p', {}, 'Le héros danse quand il bat un boss.'), el('figcaption', {}, ch.nom))
        : figure({ ...AVEC[p.cle], [p.cle]: i }, `${p.nom} : ${ch.nom}`)))) : '');
    })];
}

// Une image du site (dessin de boss, arène) ; absente : une phrase à la place.
function image(src, legendeImg, classe) {
  const img = el('img', { src, alt: '', loading: 'lazy', decoding: 'async', class: classe });
  const fig = el('figure', { class: 'ens-fig' }, img, el('figcaption', {}, legendeImg));
  img.addEventListener('error', () => img.replaceWith(el('p', { class: 'aide ens-absent' }, 'Pas d\'image')), { once: true });
  return fig;
}

async function vueBoss(catalogue) {
  const lus = await Promise.all(catalogue.chapitres.map(async (c) => {
    const relatif = cheminChapitre(c.langue, c.annee, c.chapitre);
    try { return { c, relatif, d: lireChapitre(await chargerTexte(`${RACINE}${relatif}chapitre.txt`), relatif) }; } catch { return { c, relatif, d: null }; }
  }));
  const niveaux = [['', 'Normal'], ['-difficile', 'Difficile'], ['-expert', 'Expert']];
  const secret = fiche('Boss secret : Monsieur Noé', el('div', { class: 'ens-figs' },
    image(`${RACINE}contenu/avatar/attaque.png`, 'Le boss', 'ens-boss'), image(`${RACINE}contenu/arene/secret.jpg`, 'Son arène', 'ens-arene')));
  return [el('p', { class: 'aide' }, 'Les boss de chaque chapitre et leurs arènes, en normal, difficile et Expert.'), secret,
    ...[...groupes(catalogue.chapitres)].map(([nom, liste]) => fiche(nom, ...liste.map((c) => {
      const { relatif, d } = lus.find((x) => x.c === c);
      return el('div', { class: 'ens-boss-chapitre' }, el('h3', {}, c.titre, d?.boss ? ` · ${d.boss}` : ''),
        el('div', { class: 'ens-figs' }, ...niveaux.map(([s, n]) => image(`${RACINE}${relatif}boss${s}.png`, n, 'ens-boss')),
          ...(d?.arene ? niveaux.map(([s, n]) => image(`${RACINE}contenu/arene/${d.arene}${s}.jpg`, `Arène ${n.toLowerCase()}`, 'ens-arene')) : [])));
    })))];
}

async function partieVoir(zone, catalogue) {
  const vue = VUES.find((v) => v.id === parametre('vue')) || VUES[0];
  const nav = el('nav', { class: 'segments', 'aria-label': 'Que voir ?' }, ...VUES.map((v) =>
    el('a', { class: 'seg', href: `?onglet=voir&vue=${v.id}`, 'aria-current': v === vue && 'page' }, v.nom)));
  zone.replaceChildren(nav, el('p', { class: 'aide' }, 'Chargement…'));
  const contenu = vue.id === 'heros' ? vueHeros() : vue.id === 'recompenses' ? vueRecompenses() : await vueBoss(catalogue);
  zone.replaceChildren(nav, ...contenu);
}

// Accessoire de fête du héros et objet posé à côté du boss, pour chaque fête qui en a (§7.14).
function accessoiresFetes() {
  const fetes = Object.keys(OBJET_BOSS);
  const figs = fetes.map((f) => {
    porterFete(f);
    const heros = NOMS_CHAPEAUX[f] ? figure({}, `${NOMS[f]} : ${NOMS_CHAPEAUX[f]}`) : null;
    const nomObjet = { etoile: 'étoile', oeuf: 'œuf', 'ballon-bleu': 'ballon bleu' }[OBJET_BOSS[f]] || OBJET_BOSS[f];
    const objet = el('figure', { class: 'ens-fig' }, el('div', { class: 'ens-objet' }, motif(OBJET_BOSS[f], { 'aria-hidden': 'true' })), el('figcaption', {}, `${NOMS[f]}, boss : ${nomObjet}`));
    return [heros, objet].filter(Boolean);
  }).flat();
  porterFete('');
  return fiche('Accessoires de fête', el('p', { class: 'aide' }, 'Le chapeau du héros et l\'objet à côté du boss, pendant chaque fête.'), el('div', { class: 'ens-figs' }, ...figs));
}

async function partieFetes(zone) {
  const r = await sectionFetes();
  const constats = r.constats.map((k) => k.li);
  // Liens de la page de contrôle (petits, dans le texte) changés en boutons faciles à toucher.
  const boutons = (racine) => [...racine.querySelectorAll('a')].map((a) => { a.className = 'action secondaire'; return a; });
  constats.forEach((li) => { const b = boutons(li); if (b.length) b[0].parentElement.replaceChildren('Voir le mot du jour :', el('div', { class: 'ens-liens' }, ...b)); });
  zone.replaceChildren(
    el('section', { class: 'fiche' }, el('h2', {}, 'Saisons et fêtes'), el('ul', { class: 'constats' }, ...constats)),
    fiche('Voir l\'accueil en…', el('p', { class: 'aide' }, 'Chaque lien s\'ouvre dans un nouvel onglet.'), el('div', { class: 'ens-liens' }, ...boutons(r.voir))),
    accessoiresFetes());
}

function partieLiens(zone) {
  const depot = 'https://github.com/monsieur-noe/langues-monsieur-noe';
  const lien = (href, titre, detail, externe) => el('li', {}, el('a', { class: 'choix ens-lien', href, target: '_blank', rel: 'noopener noreferrer' },
    el('span', {}, el('span', { class: 'titre' }, titre), el('span', { class: 'aide' }, detail)), externe ? el('span', { class: 'aide' }, '(GitHub)') : ''));
  zone.replaceChildren(
    fiche('En classe', el('ul', { class: 'liste' },
      lien('rappel.html', 'Rappel au tableau', 'Questions de révision à projeter en début de cours (§7.17).'))),
    fiche('Le site', el('ul', { class: 'liste' },
      lien(`${RACINE}index.html`, 'Accueil du site', 'Comme les élèves le voient.'),
      lien(`${RACINE}pages/enseignants.html`, 'Page « Enseignants »', 'Celle que voient les collègues.'),
      lien(`${RACINE}pages/parents.html`, 'Page « Parents »', 'Avec la page de confidentialité.'),
      lien(`${RACINE}controle/`, 'Ancienne page de contrôle', 'Tous les chapitres d\'un coup, sur une seule page.'))),
    fiche('GitHub', el('ul', { class: 'liste' },
      lien(depot, 'Le dépôt', 'Les fichiers du site en ligne.', true),
      lien(`${depot}/blob/main/LISEZMOI-ENSEIGNANT.md`, 'La notice', 'Ajouter un chapitre, des sons, des images.', true),
      lien(`${depot}/actions`, 'Mises en ligne', 'Une coche verte : la dernière version est en ligne.', true))),
    fiche('Mode classe', el('p', {}, 'Il ne marche que sur l\'ordinateur de la classe : dossier « site », puis « classe », double-clic sur « Lancer le mode classe ».')));
}

async function demarrer() {
  const onglet = ONGLETS.find((o) => o.id === parametre('onglet')) || ONGLETS[0];
  document.getElementById('onglets').replaceChildren(...ONGLETS.map((o) =>
    el('a', { class: 'seg', href: `?onglet=${o.id}`, 'aria-current': o === onglet && 'page' }, o.nom)));
  const zone = document.getElementById('partie');
  if (onglet.id === 'liens') return partieLiens(zone);
  if (onglet.id === 'fetes') return partieFetes(zone);
  let catalogue;
  try {
    catalogue = lireCatalogue(await chargerTexte(`${RACINE}contenu/catalogue.txt`));
  } catch {
    zone.replaceChildren(el('p', { class: 'message' }, 'Le fichier contenu/catalogue.txt est introuvable.'));
    return undefined;
  }
  if (onglet.id === 'voir') return partieVoir(zone, catalogue);
  return onglet.id === 'tout' ? partieTout(zone, catalogue) : partieChapitre(zone, catalogue.chapitres);
}

demarrer();
