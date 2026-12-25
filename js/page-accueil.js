// Accueil en trois écrans successifs : langue, puis année, puis chapitres.
// L'écran affiché dépend de l'adresse (index.html, ?langue=nl, ?langue=nl&annee=p3) :
// le bouton « retour » du navigateur fonctionne et un lien se partage.
import { lireCatalogue, lireAccueil, chargerTexte, cheminChapitre, lireMotsDecembre, fichiersPresents, lireMissions, missionsDuJour } from './donnees.js?v=8008ed95';
import { creerLecteur } from './audio.js?v=8008ed95';
import { LANGUES, parametre, muet, couleur, el, icone, encadreErreurs } from './outils.js?v=8008ed95';
import { avatar, chargerAvatar } from './avatar.js?v=8008ed95';
import { encadreFlammes, chargerVacances } from './flammes.js?v=8008ed95';
import { encadreHeros } from './heros-createur.js?v=8008ed95';
import { habiller, leJour } from './saisons.js?v=8008ed95';
import { aRevoirIci } from './a-revoir.js?v=8008ed95';
import { encadreAlbum } from './album.js?v=8008ed95';

const langue = parametre('langue');
const annee = parametre('annee');
const nomLangue = (LANGUES.find((l) => l.code === langue) || { nom: langue }).nom;

// Une carte de choix : un lien si le choix est possible, sinon une carte grisée « Bientôt ».
function carte(lien, classe, ...contenu) {
  return lien
    ? el('li', {}, el('a', { class: `choix ${classe}`, href: lien }, ...contenu, el('span', { class: 'fleche' }, icone('droite'))))
    : el('li', {}, el('span', { class: `choix off ${classe}` }, ...contenu, el('span', { class: 'pastille' }, 'Bientôt')));
}

// Écrans 2 et 3 : titre, rappel du chemin et flèche vers l'écran précédent.
function preparerEtape(consigne, retour, ...chemin) {
  document.getElementById('consigne').textContent = consigne;
  document.getElementById('retour').href = retour;
  document.getElementById('chemin').append(...chemin);
  document.getElementById('fil').hidden = false;
}

function montrer(id, cartes) {
  const liste = document.getElementById(id);
  liste.append(...cartes);
  liste.hidden = false;
}

function afficherLangues(chapitres) {
  montrer('langues', LANGUES.map((l) => carte(
    chapitres.some((c) => c.langue === l.code) && `index.html?langue=${l.code}`,
    `langue-${l.code}`,
    el('span', { class: 'bulle', lang: l.code }, l.bulle),
    el('span', { class: 'titre', lang: l.code }, l.nom, drapeau(l.drapeau)),
  )));
}

// Petit drapeau décoratif (dessiné dans index.html), même modèle partout.
function drapeau(nom) {
  const d = icone(nom);
  d.setAttribute('class', `drapeau ${nom}`);
  return d;
}

// Ligne de bienvenue (contenu/accueil.txt). Le drapeau dépend de la place du mot :
// 1re salutation = Royaume-Uni, 2e = Pays-Bas, 3e = aucun. Fichier absent : rien ne s'affiche.
const PLACES = [{ lang: 'en', drapeau: 'drapeau-gb' }, { lang: 'nl', drapeau: 'drapeau-nl' }, { lang: 'fr' }];

async function afficherBienvenue() {
  let salutations;
  try {
    salutations = lireAccueil(await chargerTexte('contenu/accueil.txt'));
  } catch {
    return;
  }
  if (!salutations.length) return;
  const ligne = document.getElementById('bienvenue');
  if (salutations.length === 1) {
    ligne.append(el('span', { class: 'salut' }, salutations[0])); // pas de « | » : telle quelle, sans drapeau
  } else {
    salutations.forEach((mot, i) => {
      const place = PLACES[i] || {};
      const salut = el('span', { class: 'salut', lang: place.lang });
      if (place.drapeau) salut.append(drapeau(place.drapeau));
      salut.append(mot);
      ligne.append(salut);
    });
  }
  ligne.hidden = false;
}

function afficherAnnees(chapitres) {
  preparerEtape('Choisis ton année.', 'index.html', el('span', { lang: langue }, nomLangue));
  // P3 à P6 toujours montrées (une année sans chapitre : « bientôt »), sauf P4 : pas de P4 en anglais (décision de l'enseignant du 2026-10-31).
  // « Grammaire » (v1.65) : une partie hors des années, toujours en dernier.
  const annees = [...new Set(['p3', ...(langue === 'en' ? [] : ['p4']), 'p5', 'p6', ...chapitres.filter((c) => c.langue === langue && c.annee !== 'grammaire').map((c) => c.annee)])].sort();
  annees.push('grammaire');
  montrer('annees', annees.map((a, i) => carte(
    chapitres.some((c) => c.langue === langue && c.annee === a) && `index.html?langue=${langue}&annee=${a}`,
    couleur(i + 2),
    el('span', { class: 'num' }, a === 'grammaire' ? 'G' : a.toUpperCase()),
    el('span', { class: 'titre' }, a === 'grammaire' ? 'Grammaire' : `${a.slice(1)}e primaire`),
  )));
}

function afficherChapitres(chapitres) {
  preparerEtape('Tes chapitres', `index.html?langue=${langue}`, el('span', { lang: langue }, nomLangue), ` · ${annee === 'grammaire' ? 'Grammaire' : annee.toUpperCase()}`);
  const liste = chapitres.filter((c) => c.langue === langue && c.annee === annee);
  if (!liste.length) {
    document.getElementById('message').append(el('p', { class: 'message' }, 'Pas encore de chapitre ici. Reviens bientôt !'));
    return;
  }
  montrer('liste-chapitres', liste.map((c, i) => carte(
    `chapitre.html?langue=${c.langue}&annee=${c.annee}&chapitre=${c.chapitre}`,
    couleur(i),
    c.vignette
      ? el('img', { class: 'num', src: `${cheminChapitre(c.langue, c.annee, c.chapitre)}images/${c.vignette}`, alt: '' })
      : el('span', { class: 'num', 'aria-hidden': 'true' }, c.revision ? icone('tourner') : String(c.ordre)), // la numérotation continue d'une année à l'autre

    el('span', { class: 'titre', lang: c.langue }, c.titre),
  )));
}

// Mission de la semaine (cahier 7.20, contenu/mission.txt) : un bouton mène droit à la rubrique demandée.
// Écran 1 : repliée, toutes les missions ; écrans 2 et 3 : ouverte, celles de la langue (et de l'année). Rien à faire : rien.
const ICONES_MISSION = { decouvre: 'oeil', entraine: 'crayon', verifie: 'etoile', joue: 'puzzle', comprends: 'ampoule' };
async function afficherMissions(chapitres) {
  let missions;
  try {
    missions = missionsDuJour(lireMissions(await chargerTexte('contenu/mission.txt'), chapitres).missions);
  } catch {
    return;
  }
  missions = missions.filter((m) => (!langue || m.langue === langue) && (!annee || m.annee === annee));
  if (!missions.length) return;
  const nomDe = (code) => LANGUES.find((l) => l.code === code).nom;
  const ou = (m) => (annee ? '' : el('span', { class: 'detail-mission' }, m.annee === 'grammaire' ? 'Grammaire' : m.annee.toUpperCase(), ...(langue ? [] : [' · ', el('span', { lang: m.langue }, nomDe(m.langue))])));
  const liens = missions.map((m) => el('li', {}, el('a', { class: `choix langue-${m.langue}`, href: `chapitre.html?langue=${m.langue}&annee=${m.annee}&chapitre=${m.chapitre}&rubrique=${m.rubrique}` },
    el('span', { class: 'num' }, icone(ICONES_MISSION[m.rubrique])),
    el('span', { class: 'texte-mission' }, el('span', { class: 'titre', lang: m.langue }, m.titre), ou(m), el('span', { class: 'detail-mission' }, m.nom)),
    el('span', { class: 'fleche' }, icone('droite')))));
  const titre = missions.length > 1 ? 'Tes missions de la semaine' : 'Ta mission de la semaine';
  const liste = el('ul', { class: 'liste' }, ...liens);
  if (langue) document.getElementById('consigne').after(el('section', { class: 'mission' }, el('h2', {}, icone('drapeau-mission'), titre), liste));
  else document.getElementById('langues').after(el('details', { class: 'mission' }, el('summary', {}, icone('drapeau-mission'), el('span', {}, titre), el('span', { class: 'ouvrir-flammes', 'aria-hidden': 'true' }, icone('droite'))), liste));
}

// « Mes mots à revoir » (cahier 7.19), au-dessus des chapitres de l'année ; rien tant que l'élève n'a rien à réviser.
function afficherARevoir(chapitres) {
  const n = aRevoirIci(langue, annee, chapitres);
  if (n === null) return;
  document.getElementById('liste-chapitres').before(el('a', { class: 'choix a-revoir-accueil', href: `revision.html?langue=${langue}&annee=${annee}` },
    el('span', { class: 'num' }, icone('tourner')),
    el('span', { class: 'texte-mission' }, el('span', { class: 'titre' }, 'Mes mots à revoir'),
      // Sans son, les mots sans dessin ne peuvent pas être demandés : pas de nombre, il serait faux.
      el('span', { class: 'detail-mission' }, n && !muet ? `${n} mot${n > 1 ? 's' : ''} t'attend${n > 1 ? 'ent' : ''} !` : '10 questions de tes chapitres')),
    el('span', { class: 'fleche' }, icone('droite'))));
}

// Mot du jour du 1er au 24 décembre (cahier 7.14), sous les cartes des écrans 2 et 3 : rien n'est gardé, seule la date compte.
// Aperçu de l'enseignant (page de contrôle) : ?decembre=5. Pas de fichier ou pas de mot ce jour-là : rien ne s'affiche.
async function afficherMotDuJour() {
  const aujourdhui = new Date();
  const jour = Number(parametre('decembre')) || (aujourdhui.getMonth() === 11 && aujourdhui.getDate());
  let mots;
  try {
    mots = lireMotsDecembre(await chargerTexte('contenu/decembre/mots.txt')).mots;
  } catch {
    return;
  }
  const m = mots.find((x) => x.jour === jour && x.langue === langue);
  if (!m) return;
  const image = m.image && `contenu/decembre/${m.image}`;
  const son = m.son && `contenu/decembre/${m.son}`;
  const presents = await fichiersPresents([image, son].filter(Boolean)); // fichier absent (ou version sans son) : le mot suffit
  document.getElementById('message').after(el('section', { class: 'mot-du-jour', 'aria-label': 'Le mot du jour' },
    el('p', { class: 'mot-titre' }, `Le mot du ${jour === 1 ? '1er' : jour} décembre`),
    presents.has(image) ? el('img', { class: 'mot-image', src: image, alt: '' }) : '',
    el('p', { class: 'mot-mot', lang: langue }, m.mot),
    el('p', { class: 'mot-fr' }, m.francais),
    presents.has(son) ? creerLecteur(son, { nom: m.mot, avecBarre: false }) : ''));
}

async function demarrer() {
  const message = document.getElementById('message');
  let catalogue;
  try {
    catalogue = lireCatalogue(await chargerTexte('contenu/catalogue.txt'));
  } catch (e) {
    message.append(encadreErreurs([{ message: e.message }], 'La liste des chapitres ne s\'affiche pas.'));
    return;
  }
  if (!langue) {
    afficherBienvenue();
    afficherLangues(catalogue.chapitres);
    document.getElementById('raccourci').hidden = false;
    await Promise.all([leJour(), chargerVacances()]); // la fête du jour, pour l'accessoire du héros ; les vacances, pour les flammes
    const flammes = encadreFlammes(); // v1.88 ; rien si le navigateur refuse de les garder
    if (flammes) document.getElementById('langues').after(flammes);
    const heros = encadreHeros();
    (flammes || document.getElementById('langues')).after(heros); // v1.92, sous les flammes
    const album = encadreAlbum(catalogue.chapitres); // §7.15, sous le héros ; rien si le navigateur refuse de le garder
    if (album) heros.after(album);
    // L'avatar dit bonjour sous le choix des langues et le lien « téléphone », seulement si contenu/avatar/bonjour.svg (ou .png) existe.
    chargerAvatar().then(() => document.getElementById('raccourci').after(avatar('bonjour', true)));
  }
  else if (!annee) afficherAnnees(catalogue.chapitres);
  else afficherChapitres(catalogue.chapitres);
  if (langue && annee) afficherARevoir(catalogue.chapitres);
  if (langue) afficherMotDuJour();
  await afficherMissions(catalogue.chapitres);
  if (catalogue.erreurs.length) {
    message.append(encadreErreurs(catalogue.erreurs, 'Certaines lignes du catalogue sont ignorées :'));
  }
}

habiller({ langue, anime: true }); // saisons et fêtes (7.14), avec le décor vivant
demarrer();
