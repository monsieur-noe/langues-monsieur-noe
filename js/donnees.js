// Lecture des fichiers texte de l'enseignant (catalogue.txt et chapitre.txt).
// Chaque erreur dit le fichier, la ligne et comment corriger : l'enseignant
// n'a que ces messages pour comprendre ce qui ne va pas.
import { LANGUES, muet } from './outils.js?v=8008ed95';

const ID_VALIDE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// Couleurs acceptées par « couleur:<nom> » dans [mots] (cahier 6.2). Un code #RRGGBB marche aussi.
export const COULEURS = {
  red: '#d32f2f', orange: '#f57c00', pink: '#f48fb1', yellow: '#fdd835', black: '#212121', green: '#2e7d32',
  purple: '#8e24aa', blue: '#1e88e5', white: '#ffffff', gray: '#9e9e9e', brown: '#795548',
};

// « couleur:red » -> '#d32f2f' ; « couleur:#C62828 » -> '#c62828' ; nom inconnu -> ''.
export function couleurIndice(valeur) {
  const nom = valeur.slice(8).trim().toLowerCase();
  return COULEURS[nom] || (/^#[0-9a-f]{6}$/.test(nom) ? nom : '');
}

// Colonnes attendues par section : [minimum, maximum, noms pour les messages].
const SECTIONS = {
  mots: [3, 4, 'id | mot | français | image (facultatif)'],
  phrases: [3, 5, 'id | phrase | français | réponse à masquer (facultatif) | autres propositions (facultatif)'],
  pistes: [2, 4, 'id | titre | texte (facultatif) | français (facultatif)'],
  dictees: [3, 4, 'id | titre | texte de la dictée | français (facultatif)'],
  ordre: [2, 4, 'id | cases séparées par « / » | son à écouter à la fin (facultatif) | intrus (facultatif)'],
  descriptions: [2, 3, 'id | texte de la description (« / » = nouvelle phrase) | français (facultatif)'],
  'fin-de-phrase': [5, 5, 'id | début de la phrase | bonne fin | autres propositions | identifiant du mot'],
  // Grammaire (v1.65) : « Je trie », « Le bon petit mot », memory des paires, « J'écoute et je clique ».
  tri: [3, 3, 'id | mot ou phrase | boîte'],
  pronoms: [5, 5, 'id | phrase | sujet à remplacer | bon pronom | autres propositions'],
  paires: [3, 3, 'id | carte 1 | carte 2'],
  ecoute: [2, 2, 'id du son | bonne réponse'],
  // « Hoe laat is het? » (v1.77) : morceaux de l'heure (het-is, half, kwart-over…) et heures 1 à 12, chacun avec son son.
  heures: [2, 2, 'id | texte'],
  // « Les voitures » (v1.98) : auto-nummer, is et les nombres 1 à 10, chacun avec son son.
  voitures: [2, 2, 'id | texte'],
  // « Habille le personnage », « Lis et dessine » et « Je sais déjà… » (2026-12-24).
  habille: [4, 4, 'id d\'une phrase | vêtement | couleur | personne'],
  dessins: [4, 4, 'id | phrase à dessiner | français | modèle'],
  'je-sais': [3, 3, 'id | Je sais… | où s\'entraîner'],
};

// Modèle d'un dessin de [dessins], morceaux séparés par « + » : « bus=red » (images/bus.svg repeint), « zon » (tel quel),
// « description-a.png », « horloge: 8:30 », « personne: trui=red, broek=blue » (js/personnage.js). null : mal écrit.
export function lireModele(texte) {
  const morceaux = texte.split(/\s\+\s/).map((m) => {
    const t = m.trim();
    if (t.startsWith('personne:')) return { personne: t.slice(9).trim() };
    const h = /^horloge:\s*(\d{1,2}):(\d\d)$/.exec(t);
    if (h) return { horloge: (+h[1] % 12) * 60 + +h[2] };
    const i = /^([a-z0-9]+(?:-[a-z0-9]+)*)(\.[a-z]+)?(?:=(.+))?$/.exec(t);
    const fond = i?.[3] ? couleurIndice(`couleur:${i[3]}`) : '';
    return i && !!fond === !!i[3] ? { image: i[1] + (i[2] || '.svg'), fond } : null;
  });
  return morceaux.includes(null) ? null : morceaux;
}
const RUBRIQUE_LIEN = /^(comprends|decouvre|entraine|verifie|joue)(\/[a-z0-9-]+)?$/;
// [explication] (« Je comprends », v1.65) : chaque ligne commence par son type ; colonnes [minimum, maximum].
// « image | horloge-parts.svg | description » (v1.77) : un dessin du dossier images/ du chapitre.
const EXPLICATION = { titre: [2, 2], texte: [2, 2], tableau: [2, 8], exemple: [3, 4], astuce: [2, 2], image: [3, 3] };

// Garde les lignes utiles avec leur numéro (lignes vides et # ignorées).
function lignesUtiles(texte) {
  return texte.replace(/^﻿/, '').split(/\r?\n/)
    .map((t, i) => ({ num: i + 1, texte: t.trim() }))
    .filter((l) => l.texte !== '' && !l.texte.startsWith('#'));
}

function colonnes(texte) {
  return texte.split('|').map((c) => c.trim());
}

function erreur(fichier, ligne, message) {
  return { fichier, ligne, message };
}

export function lireCatalogue(texte, fichier = 'contenu/catalogue.txt') {
  const chapitres = [];
  const erreurs = [];
  for (const { num, texte: ligne } of lignesUtiles(texte)) {
    const c = colonnes(ligne);
    if (c.length < 5 || c.length > 6) {
      erreurs.push(erreur(fichier, num, `il faut 5 ou 6 colonnes séparées par « | » (langue | année | chapitre | ordre | titre | vignette), il y en a ${c.length}. Vérifie qu'il ne manque pas un « | ».`));
      continue;
    }
    const [langue, annee, chapitre, ordre, titre, vignette = ''] = c;
    // Une langue inconnue de l'accueil rendrait le chapitre invisible, sans autre message.
    if (!LANGUES.some((l) => l.code === langue)) {
      erreurs.push(erreur(fichier, num, `la langue « ${langue} » n'est pas reconnue. Écris ${LANGUES.map((l) => `« ${l.code} »`).join(' ou ')}, en minuscules.`));
      continue;
    }
    if (!/^(p[1-6]|grammaire)$/.test(annee)) {
      erreurs.push(erreur(fichier, num, `l'année « ${annee} » n'est pas reconnue. Écris par exemple « p3 », « p4 » ou « grammaire », en minuscules.`));
      continue;
    }
    if (!ID_VALIDE.test(chapitre)) {
      erreurs.push(erreur(fichier, num, `le nom de chapitre « ${chapitre} » doit être en minuscules, sans accent ni espace, avec des tirets (exemple : kleren-1).`));
      continue;
    }
    if (!/^\d+$/.test(ordre)) {
      erreurs.push(erreur(fichier, num, `l'ordre « ${ordre} » doit être un nombre entier (exemple : 4).`));
      continue;
    }
    if (titre === '') {
      erreurs.push(erreur(fichier, num, 'le titre affiché est vide. Écris le titre dans la 5e colonne.'));
      continue;
    }
    // « révision » en 6e colonne : pictogramme de révision sur l'accueil, pas de numéro (demande du 2026-10-28).
    const revision = /^r[eé]vision$/i.test(vignette);
    chapitres.push({ langue, annee, chapitre, ordre: Number(ordre), titre, vignette: revision ? '' : vignette, revision });
  }
  chapitres.sort((a, b) => a.ordre - b.ordre);
  return { chapitres, erreurs };
}

// Où commence la réponse à masquer dans la phrase (-1 si absente), sans tenir compte des majuscules.
// Le mot entier d'abord : « de » ne doit pas être pris dans « rode ».
// Question et réponse (« Is he tall? Yes, he is. ») : le trou est d'abord cherché dans la réponse, écrit
// exactement pareil (v1.65) ; « Do » (majuscule) reste donc dans la question de « Do you play tennis? Yes, I do. ».
// (Sans « lookbehind » dans l'expression : Safari ne le connaît qu'à partir d'iOS 16.4.)
export function positionReponse(phrase, reponse) {
  const [p, r] = [phrase.toLowerCase(), reponse.toLowerCase()];
  const lettre = (c) => /[\p{L}\p{N}]/u.test(c || '');
  const q = phrase.indexOf('? ');
  for (let i = q >= 0 ? phrase.indexOf(reponse, q) : -1; i >= 0; i = phrase.indexOf(reponse, i + 1)) {
    if (!lettre(p[i - 1]) && !lettre(p[i + r.length])) return i;
  }
  for (let i = p.indexOf(r); i >= 0; i = p.indexOf(r, i + 1)) {
    if (!lettre(p[i - 1]) && !lettre(p[i + r.length])) return i;
  }
  return p.indexOf(r);
}

export function lireChapitre(texte, fichier = 'chapitre.txt') {
  const resultat = { titre: '', note_parents: '', couleurs: '', boss: '', arene: '', cartes_francais: '', en_couleur: [], reprend: [], listes: [], mots: [], phrases: [], pistes: [], dictees: [], ordre: [], descriptions: [], finsDePhrase: [], explication: [], tri: [], pronoms: [], paires: [], ecoute: [], heures: [], voitures: [], habille: [], dessins: [], jeSais: [], erreurs: [] };
  const err = (num, message) => resultat.erreurs.push(erreur(fichier, num, message));
  const ids = new Map(); // id -> ligne, pour repérer les doublons dans tout le chapitre
  let section = null;
  let liste = ''; // liste en cours dans [mots] ou [phrases] (ligne « liste: »), remise à zéro à chaque section
  let carte = ''; // liste de cartes en cours dans [phrases] (ligne « cartes: »)

  for (const { num, texte: ligne } of lignesUtiles(texte)) {
    const titreSection = ligne.match(/^\[(.*)\]$/);
    if (titreSection) {
      section = titreSection[1].trim().toLowerCase();
      liste = '';
      if (!SECTIONS[section] && section !== 'explication') {
        err(num, `la section « [${titreSection[1]}] » est inconnue. Les sections possibles sont [explication], [mots], [phrases], [pistes], [dictees], [ordre], [descriptions], [fin-de-phrase], [tri], [pronoms], [paires], [ecoute], [heures], [voitures], [habille], [dessins] et [je-sais].`);
        section = 'inconnue';
      }
      continue;
    }

    if (section === null) {
      // En-tête : lignes « clé: valeur » avant la première section.
      const m = ligne.match(/^([a-z_]+)\s*:\s*(.*)$/);
      if (!m) {
        err(num, 'cette ligne n\'est pas comprise. Avant [mots], on écrit seulement « titre: », « note_parents: », « couleurs: », « boss: », « arene: », « cartes_francais: » ou « reprend: ».');
      } else if (m[1] === 'reprend') {
        // Chapitre de révision (demande du 2026-10-28) : les chapitres dont il reprend tout le contenu.
        resultat.reprend = m[2].split(',').map((x) => x.trim()).filter(Boolean);
        const faux = resultat.reprend.filter((x) => !ID_VALIDE.test(x));
        if (faux.length) err(num, `« ${faux.join(', ')} » n'est pas un nom de dossier de chapitre. Écris les noms séparés par des virgules (exemple : reprend: kleuren, verjaardag).`);
        resultat.reprend = resultat.reprend.filter((x) => ID_VALIDE.test(x));
      } else if (m[1] === 'arene') {
        // Décor du combat de boss (demande du 2026-10-28) : contenu/arene/<nom>.jpg et <nom>-difficile.jpg, communs aux langues.
        resultat.arene = m[2].trim();
        if (!ID_VALIDE.test(resultat.arene)) {
          err(num, `« ${resultat.arene} » n'est pas un nom d'arène. Écris le nom du fichier sans « .jpg », en minuscules, sans accent ni espace (exemple : arene: couleurs).`);
          resultat.arene = '';
        }
      } else if (m[1] === 'en_couleur') {
        // « Je comprends » (v1.65) : mots mis en couleur ; « -ing » = tout mot qui finit ainsi.
        resultat.en_couleur = m[2].split(',').map((x) => x.trim().toLowerCase()).filter(Boolean);
      } else if (['titre', 'note_parents', 'couleurs', 'boss', 'cartes_francais'].includes(m[1])) {
        resultat[m[1]] = m[2].trim();
      } else if (m[1] !== 'video') { // « video: » est prévu pour P5-P6, ignoré en version 1
        err(num, `« ${m[1]}: » n'est pas reconnu. Les mots possibles sont « titre: », « note_parents: », « couleurs: », « boss: », « arene: », « cartes_francais: », « en_couleur: » et « reprend: ».`);
      }
      continue;
    }
    if (section === 'inconnue') continue;
    if (section === 'explication') {
      const [type, ...reste] = colonnes(ligne);
      const [min, max] = EXPLICATION[type.toLowerCase()] || [];
      if (!min) err(num, `« ${type} » n'est pas un type de ligne de [explication]. Commence la ligne par titre, texte, tableau, exemple, astuce ou image, puis « | ».`);
      else if (reste.length + 1 < min || reste.length + 1 > max || reste[0] === '') err(num, `cette ligne « ${type} » n'a pas le bon nombre de colonnes. Exemple : exemple | I am from Belgium. | Je viens de Belgique. | tobe-p1`);
      else resultat.explication.push({ type: type.toLowerCase(), colonnes: reste, ligne: num });
      continue;
    }
    // « liste: Les mois » dans [mots] : les mots suivants forment une liste de « Je découvre » (demande du 2026-10-26).
    // Dans [phrases], même nom : les phrases suivantes s'affichent avec cette liste (sans liste : avec toutes).
    const ligneListe = (section === 'mots' || section === 'phrases') && ligne.match(/^liste\s*:\s*(.*)$/);
    if (ligneListe) {
      liste = ligneListe[1].trim();
      if (section === 'mots') resultat.listes.push(liste);
      if (section === 'phrases' && !resultat.mots.some((m) => m.liste === liste)) {
        err(num, `la liste « ${liste} » n'existe pas dans [mots]. Recopie exactement le nom d'une ligne « liste: » de [mots].`);
        liste = '';
      }
      continue;
    }
    // « cartes: Je me présente » dans [phrases] : les phrases suivantes sont les cartes de cette liste de « Je découvre » (demande du 2026-10-30).
    const ligneCartes = section === 'phrases' && ligne.match(/^cartes\s*:\s*(.*)$/);
    if (ligneCartes) {
      carte = ligneCartes[1].trim();
      continue;
    }

    const [min, max, modele] = SECTIONS[section];
    const c = colonnes(ligne);
    if (c.length < min || c.length > max) {
      const manque = c.length < min ? 'il manque une colonne' : 'il y a trop de colonnes';
      err(num, `${manque} dans [${section}] : ${c.length} au lieu de ${min === max ? min : `${min} à ${max}`}. Modèle : ${modele}.`);
      continue;
    }
    const id = c[0];
    if (!ID_VALIDE.test(id)) {
      err(num, `l'identifiant « ${id} » doit être en minuscules, sans accent ni espace, avec des tirets (exemple : te-voet).`);
      continue;
    }
    // [ecoute] reprend les identifiants des phrases : ce ne sont pas de nouveaux identifiants.
    if (section === 'ecoute') {
      resultat.ecoute.push({ id, reponse: c[1], ligne: num });
      continue;
    }
    if (section === 'habille') { // de même : l'identifiant est celui d'une phrase
      const fond = couleurIndice(`couleur:${c[2]}`);
      if (!fond) err(num, `la couleur « ${c[2]} » n'est pas reconnue. Écris un de ces noms : ${Object.keys(COULEURS).join(', ')}.`);
      else resultat.habille.push({ id, vetement: c[1], couleur: c[2], fond, personne: c[3], ligne: num });
      continue;
    }
    if (ids.has(id)) {
      err(num, `l'identifiant « ${id} » est déjà utilisé ligne ${ids.get(id)}. Chaque identifiant doit être unique dans le chapitre.`);
      continue;
    }
    // Un mot avec un indice en 4e colonne (image, couleur:, texte:) peut se passer du français.
    const obligatoires = section === 'mots' && c[3] ? c.slice(1, 2) : c.slice(1, min);
    if (obligatoires.some((v) => v === '')) {
      err(num, section === 'mots' && c[1]
        ? 'le français est vide. Écris-le en 3e colonne, ou mets une image, « couleur: » ou « texte: » en 4e colonne.'
        : `une colonne obligatoire est vide. Modèle : ${modele}.`);
      continue;
    }
    if (section === 'mots' && c[3]?.startsWith('couleur:') && !couleurIndice(c[3])) {
      err(num, `la couleur « ${c[3].slice(8).trim()} » n'est pas reconnue. Écris un de ces noms : ${Object.keys(COULEURS).join(', ')} ; ou un code comme couleur:#C62828.`);
      continue;
    }
    // [ordre] : « / » sépare les cases ; ce qui est entre deux « / » forme une seule case.
    // Le « / » sans espaces reste dans la case (« broers/zussen. »).
    const cases = section === 'ordre' ? c[1].split(/\s\/\s/).map((x) => x.trim()).filter(Boolean) : [];
    if (section === 'ordre' && cases.length < 2) {
      err(num, 'il faut au moins 2 cases, séparées par « / » (exemple : Ik / woon / in / Charleroi.).');
      continue;
    }
    if (section === 'mots' && c[3]?.startsWith('texte:') && !c[3].slice(6).trim()) {
      err(num, 'rien n\'est écrit après « texte: ». Écris ce qu\'il faut afficher en grand (exemple : texte:7).');
      continue;
    }
    const dessine = section === 'dessins' && lireModele(c[3]);
    if (section === 'dessins' && !dessine) {
      err(num, `le modèle « ${c[3]} » n'est pas compris. Écris par exemple « bus=red », « bus=red + auto=blue », « horloge: 8:30 » ou « personne: trui=red ».`);
      continue;
    }
    if (section === 'je-sais' && !RUBRIQUE_LIEN.test(c[2])) {
      err(num, `« ${c[2]} » n'est pas une rubrique. Écris comprends, decouvre, entraine, verifie ou joue, suivi si besoin d'un exercice ou d'un jeu (exemple : entraine/ordre).`);
      continue;
    }
    ids.set(id, num);

    if (section === 'mots') {
      const [, mot, francais, image = ''] = c;
      resultat.mots.push({ id, mot, francais, image, liste, ligne: num });
    } else if (section === 'phrases') {
      const [, phrase, francais, reponse = '', autres = ''] = c;
      if (reponse && positionReponse(phrase, reponse) < 0) {
        err(num, `la réponse à masquer « ${reponse} » n'apparaît pas dans la phrase. Recopie-la exactement comme dans la phrase.`);
      }
      const propositions = autres ? autres.split(',').map((p) => p.trim()).filter(Boolean) : [];
      resultat.phrases.push({ id, phrase, francais, reponse, propositions, liste, carte, ligne: num });
    } else if (section === 'pistes') {
      const [, titre, texteP = '', francais = ''] = c;
      resultat.pistes.push({ id, titre, texte: texteP, francais, ligne: num });
    } else if (section === 'ordre') {
      // 4e colonne : mots en trop, séparés par des virgules (demande du 2026-10-26).
      const intrus = (c[3] || '').split(',').map((x) => x.trim()).filter(Boolean);
      resultat.ordre.push({ id, cases, son: c[2] || '', intrus, ligne: num });
    } else if (section === 'descriptions') {
      // Jeu « Qui est-ce ? » (demande du 2026-10-28) : une personne décrite, son audio et son dessin images/<id>.png.
      resultat.descriptions.push({ id, phrases: c[1].split('/').map((x) => x.trim()).filter(Boolean), francais: c[2] || '', ligne: num });
    } else if (section === 'fin-de-phrase') {
      // Exercice « Het is… » (demande de l'enseignant) : la 5e colonne nomme le mot qui donne l'image et le son.
      resultat.finsDePhrase.push({ id, debut: c[1], fin: c[2], faux: c[3].split(',').map((x) => x.trim()).filter(Boolean), mot: c[4], ligne: num });
    } else if (section === 'tri') {
      resultat.tri.push({ id, texte: c[1], boite: c[2], ligne: num });
    } else if (section === 'pronoms') {
      if (positionReponse(c[1], c[2]) < 0) err(num, `le sujet « ${c[2]} » n'apparaît pas dans la phrase. Recopie-le exactement comme dans la phrase.`);
      else resultat.pronoms.push({ id, phrase: c[1], sujet: c[2], bon: c[3], autres: c[4].split(',').map((x) => x.trim()).filter(Boolean), ligne: num });
    } else if (section === 'paires') {
      resultat.paires.push({ id, a: c[1], b: c[2], ligne: num });
    } else if (section === 'dessins') {
      resultat.dessins.push({ id, texte: c[1], francais: c[2], modele: dessine, ligne: num });
    } else if (section === 'je-sais') {
      resultat.jeSais.push({ id, texte: c[1], lien: c[2], ligne: num });
    } else if (section === 'heures' || section === 'voitures') {
      resultat[section].push({ id, texte: c[1], ligne: num });
    } else {
      const [, titre, texteD, francais = ''] = c;
      // « dates: » en 3e colonne : dictée de dates tirées au hasard, sans son à elle (demande du 2026-10-26).
      resultat.dictees.push({ id, titre, texte: texteD, francais, ligne: num, dates: texteD === 'dates:' });
    }
  }

  for (const e of resultat.ecoute) {
    if (!resultat.phrases.some((p) => p.id === e.id)) err(e.ligne, `la phrase « ${e.id} » n'est pas dans [phrases]. Recopie exactement son identifiant (1re colonne).`);
  }
  resultat.ecoute = resultat.ecoute.filter((e) => resultat.phrases.some((p) => p.id === e.id));
  for (const h of resultat.habille) {
    if (!resultat.phrases.some((p) => p.id === h.id)) err(h.ligne, `la phrase « ${h.id} » n'est pas dans [phrases]. Recopie exactement son identifiant (1re colonne).`);
  }
  for (const f of resultat.finsDePhrase) {
    if (!resultat.mots.some((m) => m.id === f.mot)) err(f.ligne, `le mot « ${f.mot} » n'est pas dans [mots]. Recopie exactement son identifiant (1re colonne).`);
  }
  if (!resultat.titre) err(1, 'il manque la ligne « titre: » en haut du fichier (exemple : titre: Kleuren).');
  return resultat;
}

// Charge un fichier texte du site. Renvoie le texte, ou lance une erreur en français.
export async function chargerTexte(chemin) {
  let reponse;
  try {
    reponse = await fetch(chemin, { cache: 'no-cache' });
  } catch {
    throw new Error(`Impossible de lire « ${chemin} ». Vérifie la connexion internet, puis recharge la page.`);
  }
  if (!reponse.ok) {
    throw new Error(`Le fichier « ${chemin} » est introuvable. Vérifie son nom (minuscules, sans accent ni espace) et son dossier.`);
  }
  return reponse.text();
}

// Renvoie l'ensemble des chemins dont le fichier existe (audios, images).
// Un fichier absent ne doit rien afficher à l'enfant : on demande seulement s'il existe (HEAD), sans le télécharger.
// Chaque fichier n'est demandé qu'une fois par page, même si plusieurs parties de la page le cherchent.
const dejaDemandes = new Map();

// Inventaire (js/inventaire.txt, écrit par tests/version.py) : les fichiers de contenu/ connus au dernier envoi, pour ne pas
// poser la question un par un. Il ne dit que « oui » : un fichier qui n'y est pas (ajouté depuis par l'enseignant) est demandé.
// Jamais utilisé par l'enseignant qui contrôle ses fichiers, ni après la découverte d'un fichier supprimé (« verifier=1 »).
const sansInventaire = typeof location === 'undefined' || /\/(controle|enseignant)\//.test(location.pathname)
  || new URLSearchParams(location.search).has('verifier');
let inventaire = null;
const lireInventaire = () => (inventaire ||= sansInventaire ? Promise.resolve(new Set())
  : fetch(new URL('inventaire.txt', import.meta.url), { cache: 'no-cache' })
    .then((r) => (r.ok ? r.text() : '')).then((t) => new Set(t.split(/\r?\n/)), () => new Set()));
const crus = new Set(); // adresses complètes des fichiers acceptés sur la foi de l'inventaire

// Un fichier de l'inventaire ne se charge pas : s'il a vraiment été supprimé (404, pas une coupure), la page se recharge une
// fois en vérifiant chaque fichier. L'enfant ne reste donc jamais devant une question sans son image ou sans son son.
export async function signalerAbsent(adresse) {
  if (!crus.delete(adresse)) return;
  const r = await fetch(adresse, { method: 'HEAD', cache: 'no-cache' }).catch(() => null);
  if (r?.status !== 404) return;
  const u = new URL(location.href);
  u.searchParams.set('verifier', '1');
  addEventListener('pageswap', (e) => e.viewTransition?.skipTransition()); // sans le fondu entre pages, qui fait planter le Safari simulé sur l'accueil
  location.replace(u.href);
}
if (typeof document !== 'undefined') document.addEventListener('error', (e) => signalerAbsent(e.target.src), true);

export async function fichiersPresents(chemins) {
  // Version muette : aucun son n'existe. Le site cache alors haut-parleurs, « Écoute » et dictées, comme pour un son absent.
  if (muet) chemins = chemins.filter((c) => !c.endsWith('.m4a'));
  const connus = await lireInventaire();
  const reponses = await Promise.all(chemins.map((chemin) => {
    if (connus.has(chemin.slice(chemin.lastIndexOf('contenu/')))) {
      crus.add(new URL(chemin, document.baseURI).href);
      return true;
    }
    if (!dejaDemandes.has(chemin)) {
      // Hors connexion ou autre souci : le fichier compte comme absent, sans message.
      dejaDemandes.set(chemin, fetch(chemin, { method: 'HEAD' }).then((r) => r.ok, () => false));
    }
    return dejaDemandes.get(chemin);
  }));
  return new Set(chemins.filter((_, k) => reponses[k]));
}

export function cheminChapitre(langue, annee, chapitre) {
  return `contenu/${langue}/${annee}/${chapitre}/`;
}

// Son d'un mot, d'une phrase, d'une dictée… (`id` : un autre son du même chapitre). Ce qu'un chapitre
// reprend d'un autre (ligne « reprend: ») garde le dossier de son chapitre d'origine dans `x.dossier`.
export const cheminSon = (x, dossier, id = x.id) => `${x.dossier || dossier}audio/${id}.m4a`;

// Ajoute à `donnees` le contenu d'un chapitre repris ; rien n'est copié : chaque élément garde son dossier
// (sons et images) et le titre de son chapitre, qui sert de groupe pour les tirages. Pas de listes : tout est mélangé.

// Un mot déjà présent (« twee » dans Zich voorstellen et Verjaardag) n'est gardé qu'une fois : sinon, deux bonnes réponses.
export function fusionner(donnees, repris, dossier) {
  const marquer = (x) => ({ ...x, dossier, chapitre: repris.titre, liste: '' });
  const vus = new Set(donnees.mots.map((m) => m.mot.toLowerCase()));
  donnees.mots.push(...repris.mots.filter((m) => !vus.has(m.mot.toLowerCase())).map(marquer));
  for (const s of ['phrases', 'pistes', 'dictees', 'ordre', 'descriptions', 'dessins']) donnees[s].push(...repris[s].map(marquer));
}

// Chapitre de révision : lit les chapitres de sa ligne « reprend: », dans l'ordre de la ligne.
// `racine` : '../' pour la page de contrôle. Un chapitre introuvable est signalé ; les autres servent quand même.
export async function puiser(donnees, langue, annee, racine = '') {
  const chapitres = await Promise.all(donnees.reprend.map(async (nom) => {
    const dossier = racine + cheminChapitre(langue, annee, nom);
    try {
      return { dossier, repris: lireChapitre(await chargerTexte(`${dossier}chapitre.txt`)) };
    } catch {
      donnees.erreurs.push(erreur('', 0, `Ligne « reprend: » : le chapitre « ${nom} » est introuvable. Recopie exactement le nom de son dossier.`));
      return null;
    }
  }));
  for (const c of chapitres.filter(Boolean)) fusionner(donnees, c.repris, c.dossier);
}


// Ligne de bienvenue (contenu/accueil.txt) : première ligne utile, découpée sur « | ».
export function lireAccueil(texte) {
  const ligne = lignesUtiles(texte)[0];
  return ligne ? colonnes(ligne.texte).filter(Boolean) : [];
}

// contenu/fetes.txt (cahier 7.14) : nom | premier jour | dernier jour | jour de la fête, dates jj/mm/aaaa.
export const FETES = ['halloween', 'saint-nicolas', 'noel', 'nouvel-an', 'carnaval', 'paques', 'fin-annee', 'rentree'];
function lireDate(t) {
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(t);
  const d = m && new Date(+m[3], m[2] - 1, +m[1]);
  return d && d.getDate() === +m[1] && d.getMonth() === m[2] - 1 ? d : null; // refuse le 31/2
}
export function lireFetes(texte, fichier = 'contenu/fetes.txt') {
  const fetes = [];
  const erreurs = [];
  for (const { num, texte: ligne } of lignesUtiles(texte)) {
    const c = colonnes(ligne);
    const [nom, ...jours] = c;
    const dates = jours.map(lireDate);
    if (c.length !== 4) erreurs.push(erreur(fichier, num, `il faut 4 colonnes séparées par « | » (fête | premier jour | dernier jour | jour de la fête), il y en a ${c.length}.`));
    else if (!FETES.includes(nom)) erreurs.push(erreur(fichier, num, `la fête « ${nom} » n'est pas reconnue. Écris ${FETES.map((f) => `« ${f} »`).join(', ')}.`));
    else if (dates.includes(null)) erreurs.push(erreur(fichier, num, `une date est mal écrite : écris-la comme 6/12/2026 (jour/mois/année).`));
    else if (dates[0] > dates[1]) erreurs.push(erreur(fichier, num, 'le premier jour vient après le dernier jour.'));
    else fetes.push({ nom, du: dates[0], au: dates[1], jour: dates[2] });
  }
  return { fetes, erreurs };
}

// contenu/mission.txt (cahier 7.20, mission de la semaine) : langue | année | chapitre | rubrique | dernier jour (facultatif).
const RUBRIQUES_MISSION = { comprends: 'Je comprends', decouvre: 'Je découvre', entraine: 'Je m\'entraîne', verifie: 'Je vérifie', joue: 'Je joue' };
const sansAccent = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, '\'').trim();
export function lireMissions(texte, chapitres, fichier = 'contenu/mission.txt') {
  const missions = [];
  const erreurs = [];
  for (const { num, texte: ligne } of lignesUtiles(texte)) {
    const c = colonnes(ligne);
    const [langue, annee, chapitre, ecrit = '', fin = ''] = c;
    // `nom` : bien écrit pour l'enfant, même si l'enseignant a tapé « je verifie ».
    const [rubrique, nom] = Object.entries(RUBRIQUES_MISSION).find(([, n]) => sansAccent(n) === sansAccent(ecrit)) || [];
    const trouve = chapitres.find((x) => x.langue === langue && x.annee === annee && x.chapitre === chapitre);
    const au = fin ? lireDate(fin) : null;
    if (c.length < 4 || c.length > 5) erreurs.push(erreur(fichier, num, `il faut 4 ou 5 colonnes séparées par « | » (langue | année | chapitre | rubrique | dernier jour), il y en a ${c.length}.`));
    else if (!trouve) erreurs.push(erreur(fichier, num, `le chapitre « ${langue} | ${annee} | ${chapitre} » n'est pas dans catalogue.txt. Recopie les trois premières colonnes de sa ligne.`));
    else if (!rubrique) erreurs.push(erreur(fichier, num, `la rubrique « ${ecrit} » n'est pas reconnue. Écris « Je découvre », « Je m'entraîne », « Je vérifie », « Je joue » ou « Je comprends ».`));
    else if (fin && !au) erreurs.push(erreur(fichier, num, 'le dernier jour est mal écrit : écris-le comme 15/1/2027 (jour/mois/année).'));
    else missions.push({ langue, annee, chapitre, titre: trouve.titre, rubrique, nom, au });
  }
  return { missions, erreurs };
}
// Encore à faire ce jour-là : jusqu'à la fin du dernier jour ; sans date, jusqu'à ce que la ligne soit enlevée.
export const missionsDuJour = (missions, date = new Date()) => missions.filter((m) => !m.au || new Date(date.getFullYear(), date.getMonth(), date.getDate()) <= m.au);

// contenu/vacances.txt (cahier 7.11) : premier jour | dernier jour | nom, dates jj/mm/aaaa. Ces jours ne cassent pas les flammes.
export function lireVacances(texte, fichier = 'contenu/vacances.txt') {
  const vacances = [];
  const erreurs = [];
  for (const { num, texte: ligne } of lignesUtiles(texte)) {
    const c = colonnes(ligne);
    const [du, au] = c.slice(0, 2).map(lireDate);
    if (c.length !== 3) erreurs.push(erreur(fichier, num, `il faut 3 colonnes séparées par « | » (premier jour | dernier jour | nom), il y en a ${c.length}.`));
    else if (!du || !au) erreurs.push(erreur(fichier, num, 'une date est mal écrite : écris-la comme 21/12/2026 (jour/mois/année).'));
    else if (du > au) erreurs.push(erreur(fichier, num, 'le premier jour vient après le dernier jour.'));
    else vacances.push({ du, au, nom: c[2] });
  }
  return { vacances, erreurs };
}

// contenu/decembre/mots.txt (cahier 7.14, mot du jour du 1er au 24 décembre) : jour | langue | mot | français | image | son.
// Image et son facultatifs (fichiers du dossier contenu/decembre/).
export function lireMotsDecembre(texte, fichier = 'contenu/decembre/mots.txt') {
  const mots = [];
  const erreurs = [];
  for (const { num, texte: ligne } of lignesUtiles(texte)) {
    const c = colonnes(ligne);
    const [jour, langue, mot, francais, image = '', son = ''] = c;
    if (c.length < 4 || c.length > 6) erreurs.push(erreur(fichier, num, `il faut de 4 à 6 colonnes séparées par « | » (jour | langue | mot | français | image | son), il y en a ${c.length}.`));
    else if (!/^\d{1,2}$/.test(jour) || jour < 1 || jour > 24) erreurs.push(erreur(fichier, num, `le jour « ${jour} » doit être un nombre de 1 à 24.`));
    else if (!['nl', 'en'].includes(langue)) erreurs.push(erreur(fichier, num, `la langue « ${langue} » n'est pas reconnue. Écris « nl » ou « en ».`));
    else if (!mot || !francais) erreurs.push(erreur(fichier, num, 'le mot et sa traduction en français sont obligatoires.'));
    else mots.push({ jour: +jour, langue, mot, francais, image, son });
  }
  return { mots, erreurs };
}
