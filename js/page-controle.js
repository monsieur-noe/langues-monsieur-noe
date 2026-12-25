// Page de contrôle de l'enseignant : relit le catalogue et chaque chapitre avec le même code que le site,
// puis dit, chapitre par chapitre, ce qui va (✔), ce qui est à vérifier (⚠) et ce qui est à corriger (✖). Cahier 7.6.
import { lireCatalogue, lireChapitre, chargerTexte, cheminChapitre, fichiersPresents, cheminSon, puiser, lireFetes, lireMotsDecembre, lireVacances, lireMissions, missionsDuJour } from './donnees.js?v=1c477f7f';
import { chercherFichiers, cheminImage } from './cartes.js?v=1c477f7f';
import { disponibles, motSecret, piecesDates, datesPossibles } from './exercices.js?v=1c477f7f';
import { creerLecteur } from './audio.js?v=1c477f7f';import { themeDuJour, THEMES, SAISONS } from './saisons.js?v=1c477f7f';
import { el } from './outils.js?v=1c477f7f';
import { habit, lirePersonne } from './personnage.js?v=1c477f7f';
import { variantesNom, conseilNom, variantesManquantes, taille, LIMITE_DICTEE } from './controle.js?v=1c477f7f';

const RACINE = '../'; // la page est dans controle/, le contenu à côté

// Demandes au serveur (2026-11-14) : la page vérifie quelque 3 000 fichiers ; envoyées toutes ensemble, GitHub
// en refusait une partie (« trop de demandes », code 429), comptées à tort comme fichiers introuvables.
// Ici seulement : 6 demandes à la fois ; un refus (429, panne du serveur, coupure) est retenté 5 fois, de plus en
// plus tard (0,5 à 8 s) ; s'il dure, le fichier est « pas vérifié », jamais « introuvable ». Seul 404 dit « absent ».
const EN_MEME_TEMPS = 6;
const ESSAIS = 5;
const nonVerifies = new Set();
const fetchDuSite = window.fetch.bind(window);
const attente = [];
let enCours = 0;
const pause = (ms) => new Promise((r) => { setTimeout(r, ms); });
async function prendrePlace() {
  while (enCours >= EN_MEME_TEMPS) await new Promise((r) => { attente.push(r); });
  enCours += 1;
}
function rendrePlace() {
  enCours -= 1;
  attente.shift()?.();
}
window.fetch = async (chemin, options) => {
  for (let essai = 1; ; essai += 1) {
    await prendrePlace();
    let reponse;
    let panne = null;
    try {
      reponse = await fetchDuSite(chemin, options);
    } catch (e) {
      panne = e;
    } finally {
      rendrePlace();
    }
    if (!panne && reponse.status !== 429 && reponse.status < 500) return reponse;
    if (essai === ESSAIS) {
      nonVerifies.add(String(chemin));
      if (panne) throw panne;
      return reponse;
    }
    await pause(500 * 2 ** (essai - 1));
  }
};
const RANG = { ok: 0, attention: 1, erreur: 2 };
const PASTILLES = { ok: ['✔', 'Tout va bien'], attention: ['⚠', 'À vérifier'], erreur: ['✖', 'À corriger'] };

const nombre = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;

export function pastille(etat) {
  const [signe, nom] = PASTILLES[etat];
  return el('span', { class: `etat ${etat}`, role: 'img', 'aria-label': nom, title: nom }, signe);
}

// Un constat : pastille, phrase, détails éventuels.
function constat(etat, titre, details = []) {
  return {
    etat,
    li: el('li', { class: 'constat' }, pastille(etat), el('div', {},
      el('p', {}, titre),
      details.length ? el('ul', {}, ...details.map((d) => el('li', {}, d))) : '')),
  };
}

// Fichiers attendus du chapitre (chemins dans son dossier). `obligatoire` : l'absence est à signaler.
// Une image sans 4e colonne n'est pas obligatoire (les images viennent plus tard), mais un nom voisin trouvé est signalé.
// `dossier` : celui du chapitre, ou celui du chapitre d'origine pour ce qu'il reprend (ligne « reprend: »).
function attendus(donnees, vignette, dossier) {
  const { mots, phrases, pistes, dictees, descriptions } = donnees;
  return [
    ...[...mots, ...phrases, ...pistes, ...dictees.filter((d) => !d.dates), ...descriptions, ...donnees.heures, ...donnees.voitures].map((x) => ({ chemin: `audio/${x.id}.m4a`, id: x.id, obligatoire: true, dossier: x.dossier || dossier })),
    ...mots.filter((m) => !/^(texte|couleur):/.test(m.image)).map((m) => ({ chemin: cheminImage(m, ''), id: m.id, obligatoire: !!m.image, dossier: m.dossier || dossier })),
    // « Qui est-ce ? » : le dessin de chaque personne décrite.
    ...descriptions.map((d) => ({ chemin: `images/${d.id}.png`, id: d.id, obligatoire: true, dossier: d.dossier || dossier })),
    // « Les voitures » : le dessin repeint (v1.98).
    ...(donnees.voitures.length ? [{ chemin: 'images/auto.svg', id: 'auto.svg', obligatoire: true, dossier }] : []),
    // « Lis et dessine » et « Habille le personnage » (v2.29) : les dessins du site, une fois chacun.
    ...new Map([
      ...donnees.dessins.flatMap((d) => d.modele.filter((m) => m.image).map((m) => ({ nom: m.image, dossier: d.dossier || dossier }))),
      ...donnees.habille.map((h) => ({ nom: `${h.vetement}.svg`, dossier })),
    ].map((i) => [i.dossier + i.nom, { chemin: `images/${i.nom}`, id: i.nom, obligatoire: true, dossier: i.dossier }])).values(),
    ...(vignette ? [{ chemin: `images/${vignette}`, id: `vignette ${vignette}`, obligatoire: true, dossier }] : []),
    // Décor du combat de boss (ligne « arene: »), dans le dossier commun contenu/arene/.
    ...(donnees.arene ? ['', '-difficile'].map((v) => ({ chemin: `arene/${donnees.arene}${v}.jpg`, id: `arène ${donnees.arene}${v}.jpg`, obligatoire: true, dossier: `${RACINE}contenu/` })) : []),
  ];
}

// Audios ou images absents : nom voisin trouvé -> conseil précis ; sinon, liste des identifiants.
async function fichiersManquants(absents, quoi) {
  if (!absents.length) return [];
  const conseils = [];
  const introuvables = [];
  const pasVerifies = [];
  await Promise.all(absents.map(async (a) => {
    if (nonVerifies.has(a.dossier + a.chemin)) { // le serveur n'a pas répondu : on ne sait pas
      pasVerifies.push(a.id);
      return;
    }
    const voisins = variantesNom(a.chemin);
    const trouves = await fichiersPresents(voisins.map((v) => a.dossier + v));
    const trouve = voisins.find((v) => trouves.has(a.dossier + v));
    if (trouve) conseils.push(conseilNom(a.chemin, trouve));
    else if (a.obligatoire) introuvables.push(a.id);
  }));
  if (introuvables.length) {
    conseils.push(`Introuvables : ${introuvables.join(', ')}. Vérifie les majuscules, les accents, les espaces et l'extension.`);
  }
  if (pasVerifies.length) {
    conseils.push(`Pas pu vérifier, le serveur était trop occupé : ${pasVerifies.join(', ')}. Recharge la page dans quelques minutes.`);
  }
  return conseils.length ? [constat('attention', quoi, conseils)] : [];
}

// Mots secrets des 7 derniers jours : pour vérifier le mot qu'un élève montre en classe.
function motsSecrets(mots, langue) {
  if (!mots.length) return '';
  const jours = [0, 1, 2, 3, 4, 5, 6].map((k) => {
    const d = new Date();
    d.setDate(d.getDate() - k);
    const nom = k ? d.toLocaleDateString('fr-BE', { weekday: 'long', day: 'numeric', month: 'long' }) : 'aujourd\'hui';
    return el('li', {}, `${nom} : `, el('strong', { lang: langue }, motSecret(mots, d)));
  });
  return el('div', { class: 'secrets' }, el('p', {}, 'Mots secrets (fin de « Je vérifie ») :'), el('ul', {}, ...jours));
}

// Écouter les sons du chapitre (v1.84, pour vérifier ses enregistrements) : mots, phrases, descriptions et heures,
// avec leur texte et le nom du fichier ; « Tout écouter à la suite » les enchaîne (une pause arrête la suite).
// Dictées et pistes, longues, n'y sont pas. Les lecteurs ne sont créés qu'à l'ouverture (pas de téléchargement avant).
function ecouteSons(donnees, dossier, presents) {
  const sons = [...donnees.mots, ...donnees.phrases, ...donnees.descriptions, ...donnees.heures, ...donnees.voitures]
    .filter((x) => presents.has(cheminSon(x, dossier)));
  if (!sons.length) return '';
  const bloc = el('details', { class: 'ecoute-sons' }, el('summary', {}, `Écouter les sons (${sons.length})`));
  bloc.addEventListener('toggle', () => {
    if (!bloc.open || bloc.querySelector('ol')) return;
    const lignes = sons.map((x) => {
      const lecteur = creerLecteur(cheminSon(x, dossier), { nom: x.id, lent: false });
      return el('li', {}, lecteur, el('span', { lang: donnees.langue }, x.mot || x.phrase || x.titre || x.texte || x.id), ' ', el('small', {}, `${x.id}.m4a`));
    });
    const tout = el('button', { type: 'button', class: 'action secondaire' }, 'Tout écouter à la suite');
    let suite = false;
    const jouer = (k) => {
      lignes.forEach((l, j) => l.classList.toggle('en-cours', j === k));
      if (k >= lignes.length) { suite = false; return; }
      lignes[k].scrollIntoView({ block: 'nearest' });
      lignes[k].firstChild.jouer();
    };
    lignes.forEach((l, k) => l.firstChild.addEventListener('fin', () => { if (suite) jouer(k + 1); }));
    tout.addEventListener('click', () => { suite = true; jouer(0); });
    bloc.append(tout, el('ol', {}, ...lignes));
  });
  return bloc;
}

// Résultat en morceaux (état, titre, constats, compteurs…) : la page de contrôle en fait une carte,
// l'espace enseignant (7.16) les range autrement.
export async function controlerChapitre(c) {
  const relatif = cheminChapitre(c.langue, c.annee, c.chapitre);
  const dossier = RACINE + relatif;
  const fichier = `${relatif}chapitre.txt`;
  const titre = el('h2', {}, `${c.titre} `, el('span', { class: 'sous-titre' }, `(${c.langue} · ${c.annee} · ${c.chapitre})`));

  let donnees;
  try {
    donnees = lireChapitre(await chargerTexte(RACINE + fichier), fichier);
    await puiser(donnees, c.langue, c.annee, RACINE); // chapitre de révision : ses sons et images restent dans les autres chapitres
  } catch {
    return { etat: 'erreur', titre, constats: [constat('erreur', `Le fichier ${fichier} est introuvable.`, [
      `Vérifie que le dossier du chapitre s'appelle exactement « ${c.chapitre} », comme dans catalogue.txt, et qu'il contient chapitre.txt.`,
    ])] };
  }

  const constats = [];
  if (donnees.erreurs.length) {
    constats.push(constat('erreur', `Erreurs dans ${fichier} (ces lignes sont ignorées par le site) :`,
      donnees.erreurs.map((e) => (e.ligne ? `ligne ${e.ligne} : ${e.message}` : e.message))));
  }

  const tous = attendus(donnees, c.vignette, dossier);
  const { presents, indices } = await chercherFichiers(donnees, dossier, tous.map((a) => a.dossier + a.chemin));
  const absents = tous.filter((a) => !presents.has(a.dossier + a.chemin));
  constats.push(...await fichiersManquants(absents.filter((a) => a.chemin.startsWith('audio/')), 'Audios mal nommés ou manquants :'));
  constats.push(...await fichiersManquants(absents.filter((a) => /^(images|arene)\//.test(a.chemin)), 'Images mal nommées ou manquantes :'));

  // Dictées trop lourdes (3 Mo au plus) : plus longues à charger sur un vieux téléphone.
  const lourdes = [];
  await Promise.all(donnees.dictees.filter((d) => !d.dates).map(async (d) => {
    const t = await taille(cheminSon(d, dossier));
    if (t > LIMITE_DICTEE) lourdes.push(`${d.id} : ${(Math.ceil(t / 1024 / 102.4) / 10).toFixed(1).replace('.', ',')} Mo. Demande à Claude de réduire le fichier.`);
  }));
  if (lourdes.length) constats.push(constat('attention', 'Dictées de plus de 3 Mo :', lourdes));

  // Variantes d'exercice : même calcul que les pages d'exercices.
  const aSon = (x) => presents.has(cheminSon(x, dossier));
  const n = c.annee === 'p3' ? 3 : 4;
  const mots = donnees.mots.map((m, k) => ({ ...m, ind: indices[k], son: aSon(m) }));
  const phrases = donnees.phrases.map((p) => ({ ...p, son: aSon(p) }));
  const manque = variantesManquantes(disponibles(mots, phrases, n, c.annee === 'grammaire'), mots, phrases, n)
    .filter((m) => c.langue === 'nl' || !m.nom.includes('De ou het')); // pas de sens hors du néerlandais
  const aCorriger = manque.filter((m) => !m.normal);
  const detail = manque.map((m) => `${m.nom} : ${m.message}`);
  constats.push(aCorriger.length
    ? constat('attention', 'Exercices pas proposés aux élèves :', detail)
    : constat('ok', 'Tous les exercices possibles sont proposés.', detail));
  if (donnees.dictees.some((d) => d.dates) && !datesPossibles(piecesDates(mots))) {
    constats.push(constat('attention', 'Dictée de dates pas proposée : il faut des jours, des mois et des nombres de 1 à 31 (texte:), avec leur son.'));
  }

  // Personnages : un vêtement ou un mot que le dessin ne connaît pas (js/personnage.js).
  const inconnus = [...donnees.habille.filter((h) => !habit(h.vetement)).map((h) => `ligne ${h.ligne} : « ${h.vetement} »`),
    ...[...donnees.habille.map((h) => [h, h.personne]), ...donnees.dessins.flatMap((d) => d.modele.filter((m) => m.personne !== undefined).map((m) => [d, m.personne]))]
      .flatMap(([x, p]) => lirePersonne(p).erreurs.map((e) => `ligne ${x.ligne} : « ${e} »`))];
  if (inconnus.length) constats.push(constat('attention', 'Personnages : mots que le dessin ne connaît pas (voir contenu/_modele/chapitre.txt) :', inconnus));

  if (donnees.mots.length < 4) constats.push(constat('attention', `Seulement ${donnees.mots.length} mots : il en faut au moins 4.`));

  const audios = attendus(donnees, '', dossier).filter((a) => a.chemin.startsWith('audio/'));
  const nbAudios = audios.filter((a) => presents.has(a.dossier + a.chemin)).length;

  const compteurs = el('p', { class: 'compteurs' },
    `${nombre(donnees.mots.length, 'mot')} · ${nombre(donnees.phrases.length, 'phrase')} · ${nombre(donnees.dictees.length, 'dictée')} · ${nbAudios} sur ${nombre(audios.length, 'audio')} présents`);

  const pire = constats.reduce((a, k) => (RANG[k.etat] > RANG[a] ? k.etat : a), 'ok');
  if (pire === 'ok') constats.unshift(constat('ok', 'Aucune erreur, aucun fichier manquant.'));
  // Ouvre le chapitre tel que les élèves le voient, dans un nouvel onglet (la page de contrôle reste ouverte).
  const voir = el('p', {}, el('a', { class: 'action secondaire', target: '_blank',
    href: `${RACINE}chapitre.html?langue=${c.langue}&annee=${c.annee}&chapitre=${c.chapitre}` }, 'Voir comme un élève'));
  return { etat: pire, titre, constats, compteurs, secrets: motsSecrets(donnees.mots, c.langue), voir, ecoute: ecouteSons({ ...donnees, langue: c.langue }, dossier, presents) };
}

function carte({ etat, titre, constats, compteurs = '', secrets = '', voir = '', ecoute = '' }) {
  titre.prepend(pastille(etat), ' ');
  return el('section', { class: 'fiche controle-chapitre' }, titre, compteurs, voir,
    el('ul', { class: 'constats' }, ...constats.map((k) => k.li)), secrets, ecoute);
}

// Saisons et fêtes (7.14) : erreurs de contenu/fetes.txt, ce que le site montre aujourd'hui, et aperçu de chaque décor.
export const NOMS = { hiver: 'Hiver', printemps: 'Printemps', ete: 'Été', automne: 'Automne', halloween: 'Halloween', 'saint-nicolas': 'Saint-Nicolas', noel: 'Noël', 'nouvel-an': 'Nouvel An', carnaval: 'Carnaval', paques: 'Pâques', 'fin-annee': 'Fin d\'année', rentree: 'Rentrée' };
// Vacances (7.11) et mission de la semaine (7.20) : erreurs, et ce que les élèves voient aujourd'hui.
async function constatsVacances() {
  let lu;
  try {
    lu = lireVacances(await chargerTexte(`${RACINE}contenu/vacances.txt`));
  } catch {
    return [constat('attention', 'Le fichier contenu/vacances.txt est introuvable : les vacances cassent les flammes des élèves.')];
  }
  const r = [];
  if (lu.erreurs.length) r.push(constat('erreur', 'Erreurs dans contenu/vacances.txt (ces lignes sont ignorées) :', lu.erreurs.map((e) => `ligne ${e.ligne} : ${e.message}`)));
  const fin = lu.vacances.reduce((d, v) => (v.au > d ? v.au : d), new Date(0));
  r.push(fin - Date.now() < 120 * 864e5
    ? constat('attention', 'Vacances : il reste moins de 4 mois de dates. Demande à Claude d\'ajouter celles de l\'année suivante.')
    : constat('ok', `Vacances (flammes protégées) : ${nombre(lu.vacances.length, 'période')}, jusqu'au ${fin.toLocaleDateString('fr-BE')}.`));
  return r;
}
async function constatsMissions() {
  let lu;
  try {
    const { chapitres } = lireCatalogue(await chargerTexte(`${RACINE}contenu/catalogue.txt`));
    lu = lireMissions(await chargerTexte(`${RACINE}contenu/mission.txt`), chapitres);
  } catch {
    return [constat('ok', 'Mission de la semaine : aucune (pas de fichier contenu/mission.txt).')];
  }
  const r = [];
  if (lu.erreurs.length) r.push(constat('erreur', 'Erreurs dans contenu/mission.txt (ces lignes sont ignorées) :', lu.erreurs.map((e) => `ligne ${e.ligne} : ${e.message}`)));
  const actives = missionsDuJour(lu.missions);
  r.push(constat('ok', actives.length ? 'Mission de la semaine, aujourd\'hui :' : 'Mission de la semaine : aucune aujourd\'hui (fichier contenu/mission.txt).',
    actives.map((m) => `${m.langue} · ${m.annee} · ${m.titre} · ${m.nom}${m.au ? `, jusqu'au ${m.au.toLocaleDateString('fr-BE')}` : ''}`)));
  // « Je comprends » n'existe que si le chapitre a une section [explication] : sinon, le bouton ouvrirait « Je découvre ».
  for (const m of actives.filter((x) => x.rubrique === 'comprends')) {
    const texte = await chargerTexte(`${RACINE}${cheminChapitre(m.langue, m.annee, m.chapitre)}chapitre.txt`).catch(() => '');
    if (!lireChapitre(texte).explication.length) r.push(constat('attention', `Mission de la semaine : le chapitre « ${m.titre} » n'a pas de rubrique « Je comprends ». Le bouton ouvre « Je découvre » à la place.`));
  }
  return r;
}

export async function sectionFetes() {
  let lu = null;
  try {
    lu = lireFetes(await chargerTexte(`${RACINE}contenu/fetes.txt`));
  } catch { /* fichier absent : signalé plus bas */ }
  const constats = [];
  if (!lu) constats.push(constat('attention', 'Le fichier contenu/fetes.txt est introuvable : le site suit seulement les saisons.'));
  else if (lu.erreurs.length) constats.push(constat('erreur', 'Erreurs dans contenu/fetes.txt (ces lignes sont ignorées) :', lu.erreurs.map((e) => `ligne ${e.ligne} : ${e.message}`)));
  const fetes = lu ? lu.fetes : [];
  const fin = fetes.reduce((d, f) => (f.au > d ? f.au : d), new Date(0));
  if (lu && fin - Date.now() < 120 * 864e5) constats.push(constat('attention', `Les fêtes sont prévues jusqu'au ${fin.toLocaleDateString('fr-BE')} seulement : demande à Claude d'ajouter les dates de l'année suivante.`));
  else if (lu) constats.push(constat('ok', `${nombre(fetes.length, 'fête')} prévue${fetes.length > 1 ? 's' : ''}, jusqu'au ${fin.toLocaleDateString('fr-BE')}.`));
  const jour = themeDuJour(fetes);
  constats.push(constat('ok', `Aujourd'hui, le site montre : ${NOMS[jour.fete || jour.saison]}${jour.message ? ', avec le message de fête' : ''}.`));
  // Mot du jour de décembre : erreurs, fichiers absents, jours remplis, et un lien pour voir chaque mot à l'avance.
  let decembre = null;
  try {
    decembre = lireMotsDecembre(await chargerTexte(`${RACINE}contenu/decembre/mots.txt`));
  } catch { /* fichier absent : pas de mot du jour */ }
  const motsDec = decembre ? decembre.mots : [];
  if (decembre?.erreurs.length) constats.push(constat('erreur', 'Erreurs dans contenu/decembre/mots.txt (ces lignes sont ignorées) :', decembre.erreurs.map((e) => `ligne ${e.ligne} : ${e.message}`)));
  const fichiersDec = [...new Set(motsDec.flatMap((m) => [m.image, m.son]).filter(Boolean))];
  const presentsDec = await fichiersPresents(fichiersDec.map((f) => `${RACINE}contenu/decembre/${f}`));
  const absentsDec = fichiersDec.filter((f) => !presentsDec.has(`${RACINE}contenu/decembre/${f}`));
  if (absentsDec.length) constats.push(constat('attention', 'Mot du jour de décembre : fichiers introuvables dans contenu/decembre/ (le mot s\'affiche sans eux) :', absentsDec));
  for (const langue of ['nl', 'en']) {
    const jours = motsDec.filter((m) => m.langue === langue).map((m) => m.jour).sort((a, b) => a - b);
    constats.push(constat('ok', `Mot du jour de décembre (${langue === 'nl' ? 'néerlandais' : 'anglais'}) : ${jours.length ? `${nombre(jours.length, 'jour')} sur 24.` : 'aucun mot pour l\'instant (fichier contenu/decembre/mots.txt).'}`,
      jours.length ? [el('span', {}, 'Voir : ', ...jours.flatMap((j) => [' ', el('a', { href: `${RACINE}index.html?langue=${langue}&decembre=${j}`, target: '_blank', rel: 'noopener noreferrer' }, String(j))]))] : []));
  }
  constats.push(...await constatsVacances(), ...await constatsMissions());
  const liens = Object.keys(THEMES).flatMap((nom) => [', ', el('a', { href: `${RACINE}index.html?${SAISONS.includes(nom) ? 'saison' : 'fete'}=${nom}`, target: '_blank', rel: 'noopener noreferrer' }, NOMS[nom])]).slice(1);
  const etat = constats.reduce((e, k) => (RANG[k.etat] > RANG[e] ? k.etat : e), 'ok');
  return { etat, titre: el('h2', {}, 'Saisons et fêtes'), constats, voir: el('p', { class: 'aide' }, 'Voir l\'accueil en : ', ...liens, '.') };
}

export async function demarrer() {
  const zone = document.getElementById('resultats');
  let catalogue;
  try {
    catalogue = lireCatalogue(await chargerTexte(`${RACINE}contenu/catalogue.txt`));
  } catch {
    zone.replaceChildren(el('section', { class: 'fiche controle-chapitre' }, el('ul', { class: 'constats' },
      constat('erreur', 'Le fichier contenu/catalogue.txt est introuvable.', ['Vérifie qu\'il existe dans le dossier contenu/ et qu\'il s\'appelle exactement catalogue.txt.']).li)));
    return;
  }
  const parties = [];
  if (catalogue.erreurs.length) {
    parties.push(el('section', { class: 'fiche controle-chapitre' },
      el('h2', {}, pastille('erreur'), ' Catalogue'),
      el('ul', { class: 'constats' }, constat('erreur', 'Erreurs dans contenu/catalogue.txt (ces chapitres n\'apparaissent pas sur le site) :',
        catalogue.erreurs.map((e) => `ligne ${e.ligne} : ${e.message}`)).li)));
  }
  parties.push(...(await Promise.all(catalogue.chapitres.map(controlerChapitre))).map(carte), carte(await sectionFetes()));
  zone.replaceChildren(...parties);
}

if (document.getElementById('resultats')) demarrer(); // seulement sur la page de contrôle (l'espace enseignant importe ce fichier)
