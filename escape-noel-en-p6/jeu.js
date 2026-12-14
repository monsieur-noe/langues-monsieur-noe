// Escape game de Noël en anglais, P6, sur tablette « Santa's Big Riddle » : le déroulé du jeu.
// Adresse : escape-noel-en-p6/?groupe=3 (carte QR du groupe). La progression reste sur la tablette (clé escapeNoelEnP6).
import { el } from '../js/outils.js?v=b254143b';
import { neige } from '../js/neige.js?v=b254143b';
import { EN } from './donnees.js?v=b254143b';
import { lire, ecrire, effacer, ETAPES, ETOILES, etape, getal, codeFinal, etoile, image, parle, cesar, ABC, carte, etapesVol, somme, sommes } from './commun-en.js?v=b254143b';
import { sapin, hulp as hulpNl, cadenas, fenetre, saisieCode, secouer } from '../escape-noel/commun.js?v=b254143b';
import { coffre, guirlande, solNeige } from '../escape-noel/dessins.js?v=b254143b';

const main = document.querySelector('main');
let etat = null;
const hulp = (indices) => hulpNl(indices, { knopTekst: EN.hulpKnop, op: EN.hulpOp, lang: 'en' });

// ---------- Démarrage : quel groupe ? ----------
function demarrer() {
  const n = Number(new URLSearchParams(location.search).get('groupe'));
  const groupe = Number.isInteger(n) && n >= 1 && n <= EN.groupes.length ? n : 0;
  const sauve = lire();
  if (!groupe) {
    if (sauve?.groupe) { etat = sauve; return afficher(); }
    // Sans carte QR : le groupe se choisit à l'écran.
    return ecran(el('div', { class: 'accueil-vide' }, el('p', { class: 'grand-emoji', 'aria-hidden': 'true' }, '📷'),
      el('h1', { tabindex: '-1' }, 'Scanne la carte de ton groupe'), el('p', {}, 'Pas de carte ? Touche ton groupe :'),
      el('div', { class: 'choix-groupe-en' }, ...EN.groupes.map((g, i) => bouton(el('span', { lang: 'en' }, `${g.emoji} ${g.naam}`), () => { location.href = `./?groupe=${i + 1}`; })))));
  }
  if (sauve?.groupe && sauve.groupe !== groupe) {
    return ecran(el('div', { class: 'accueil-vide' }, el('p', { class: 'grand-emoji', 'aria-hidden': 'true' }, '✋'),
      el('h1', { tabindex: '-1' }, `Cette tablette joue déjà pour le groupe ${sauve.groupe} (${EN.groupes[sauve.groupe - 1]?.naam || ''}).`),
      el('p', {}, 'Demande à Mr Noé.')), boutonCle());
  }
  etat = sauve?.groupe === groupe ? sauve : { groupe, v: EN.groupes[groupe - 1].variante, etape: 0, phase: 'jeu', sous: 0, choix: {} };
  ecrire(etat);
  afficher();
}

function changer(modif) {
  Object.assign(etat, modif);
  ecrire(etat);
  afficher();
}
const cle = () => ETAPES[etat.etape];
const donnees = () => etape(cle(), etat.v);

function gagne() {
  if (etat.etape === 0) return changer({ phase: 'bravo' });
  changer({ phase: donnees().ster ? 'ster' : 'fin' });
}
const suivante = () => changer({ etape: etat.etape + 1, phase: 'rollen', sous: 0, choix: {} });

// ---------- Mise en page commune ----------
function ecran(...contenu) {
  main.replaceChildren(...contenu);
  scrollTo(0, 0);
  main.querySelector('h1, h2')?.focus({ preventScroll: true });
}
function entete() {
  const g = EN.groupes[etat.groupe - 1];
  const faites = Math.max(0, etat.etape - 1 + (etat.phase === 'ster' ? 1 : 0));
  return el('header', { class: 'bandeau-noel' },
    el('div', { class: 'groupe' }, el('span', { class: 'image-groupe' }, image(g.beeld, g.emoji)), el('span', { lang: 'en' }, g.naam)),
    el('div', { class: 'progression' }, sapin(Math.min(6, faites), etat.etape > 0 || etat.phase === 'bravo', etat.phase === 'ster')));
}
const titre = (texte, en = true) => el('h1', { tabindex: '-1', lang: en ? 'en' : null }, texte);
function bouton(texte, action, classe = 'bouton-principal') {
  const b = el('button', { type: 'button', class: classe }, texte);
  b.addEventListener('click', action);
  return b;
}
const consigne = (texte) => el('p', { class: 'consigne-noel' }, texte);
function croix(message, texte = EN.fout) {
  message.className = 'message-cadenas faux';
  message.replaceChildren(el('span', { class: 'signe', 'aria-hidden': 'true' }, '✗'), ' ', texte);
}
function juste(message) {
  message.className = 'message-cadenas juste';
  message.replaceChildren(el('span', { class: 'signe', 'aria-hidden': 'true' }, '✓'), ' Bravo !');
}
// Un cadenas qui appelle gagne() (ou ok) quand la réponse est juste.
const verrou = (antwoord, label, aide, ok = gagne, chiffres = false) => cadenas({ antwoord, chiffres, label, aide: aide.suivant, ok: () => setTimeout(ok, 900) });

// Bouton 🔑 : le code PIN propose d'effacer la partie ; un code de secours valide l'étape en cours.
function boutonCle() {
  const b = el('button', { type: 'button', class: 'bouton-cle', 'aria-label': 'Code de l\'enseignant' }, '🔑');
  b.addEventListener('click', () => {
    const fermer = fenetre('Code de l\'enseignant', saisieCode({ valider: (code) => {
      if (code === EN.pin) {
        fermer();
        const oui = bouton('Oui, tout effacer', () => { effacer(); location.href = etat ? './' : location.href; }, 'bouton-principal danger');
        fenetre('Nouvelle classe', el('p', {}, 'Effacer la partie de cette tablette ? Le jeu recommence au début.'), oui);
        return true;
      }
      if (!etat || !['rollen', 'jeu'].includes(etat.phase) || code !== donnees().secours) return false;
      fermer();
      gagne();
      return true;
    } }));
  });
  return b;
}

function afficher() {
  const phase = etat.phase;
  let contenu;
  if (phase === 'rollen') contenu = ecranRollen();
  else if (phase === 'ster') contenu = ecranSter();
  else if (phase === 'bravo') contenu = ecranBravoLetter();
  else if (phase === 'fin') contenu = ecranVictoire();
  else if (phase === 'diplome') contenu = ecranDiplome();
  else contenu = JEUX[cle()]();
  const fete = cle() === 'letter' || phase === 'fin' || phase === 'diplome';
  ecran(entete(), fete ? guirlande() : '', el('div', { class: `scene en-p6 ${cle()} phase-${phase}` }, ...[].concat(contenu)), fete ? solNeige() : '', boutonCle());
  neige(fete);
}

// ---------- Écrans communs ----------
function ecranRollen() {
  const r = EN.rollen;
  return [
    el('p', { class: 'surtitre', lang: 'en' }, etat.etape < 7 ? `Riddle ${etat.etape} · ${donnees().titel}` : donnees().titel),
    titre(r.titel), consigne(r.fr),
    el('ul', { class: 'roles' }, ...r.lijst.map((x) => el('li', {}, el('span', { class: 'icone-role', 'aria-hidden': 'true' }, x.icoon),
      el('span', {}, el('strong', { lang: 'en' }, x.en), el('span', { class: 'fr' }, x.fr))))),
    etat.etape === 1 ? el('p', { class: 'note' }, r.uitleg) : '',
    bouton('On est prêts !', () => changer({ phase: 'jeu' })),
  ];
}
function ecranSter() {
  const nom = donnees().ster;
  return [
    el('div', { class: 'grande-etoile' }, etoile(nom, true, etat.v)),
    titre(`Star ${EN.kleuren[nom]}: ${getal(nom, etat.v)}`),
    el('p', { class: 'consigne-noel', lang: 'en' }, EN.sterBericht.en),
    consigne(EN.sterBericht.fr),
    bouton('Continuer ➜', suivante),
  ];
}

// ---------- The letter (affichée à l'écran : les élèves ne la reçoivent pas sur papier) ----------
function letter() {
  const e = donnees(), aide = hulp(e.indices);
  return [titre(e.titel), el('div', { class: 'deux-colonnes' },
    el('div', {}, el('div', { class: 'lettre-en', lang: 'en' }, el('p', {}, 'Dear children,'), ...e.zinnen.map((z) => el('p', {}, z)), el('p', { class: 'signature-en' }, 'Santa'))),
    el('div', {}, parle(e.vraag, 'reflechit'), el('div', { class: 'cadre-noel' }, verrou(String(e.getal), 'Nombre secret', aide, gagne, true), aide)))];
}
function ecranBravoLetter() {
  const n = donnees().getal;
  return [
    parle('Well done! That is the number of my letter.', 'bravo'),
    el('div', { class: 'brief' }, el('span', { class: 'chiffre-brief' }, n), el('span', { lang: 'en' }, 'letter')),
    titre(`Notez ${n} dans la case « letter » de votre star card.`, false),
    bouton('Continuer ➜', suivante),
  ];
}

// ---------- Riddle 1 : le code secret (la clé, puis le message mot par mot) ----------
function riddle1() {
  const e = donnees(), aide = hulp(e.indices);
  const mots = e.message.split(' '), codes = cesar(e.message, e.key).split(' '), i = etat.sous;
  const message = el('div', { class: 'message-en', 'aria-label': 'Message codé' }, ...codes.map((c, k) => el('div', { class: `mot-code-en${k === i - 1 ? ' actuel' : ''}` },
    el('strong', {}, c), el('span', { lang: 'en' }, k < i - 1 ? mots[k] : '…'))));
  const gauche = el('div', {}, parle(e.uitleg, 'elf'),
    el('p', { class: 'exemple-noel', lang: 'en' }, `Example, key ${e.voorbeeld.key}: `, el('mark', {}, cesar(e.voorbeeld.message, e.voorbeeld.key)), ' → ', el('strong', {}, e.voorbeeld.message)),
    el('div', { class: 'alphabet-en', 'aria-label': 'Alphabet' }, ...ABC.split('').map((c) => el('span', {}, c))), message);
  let droite;
  if (i === 0) droite = [parle(`The key: ${e.vraag}`, 'reflechit'), verrou(String(e.key), 'Clé', aide, () => changer({ sous: 1 }), true), aide];
  else if (i <= mots.length) {
    droite = [el('div', { class: 'ligne-consigne' }, consigne('Décodez le message.'), el('span', { class: 'compteur-noel', lang: 'en' }, `Word ${i} / ${mots.length}`)),
      el('p', { class: 'cle-en', lang: 'en' }, `Key: ${e.key}`), el('p', { class: 'code-actuel-en' }, codes[i - 1]),
      verrou(mots[i - 1], `Mot ${i}`, aide, () => (i === mots.length ? gagne() : changer({ sous: i + 1 }))), aide];
  }
  return el('div', { class: 'deux-colonnes' }, gauche, el('div', {}, ...droite));
}

// ---------- Riddle 2 : qui va où ? (grille sur le brouillon, réponse complète à l'écran) ----------
function riddle2() {
  const e = donnees(), aide = hulp(e.indices), choix = etat.choix;
  const message = el('p', { class: 'message-cadenas', 'aria-live': 'polite' });
  let rates = 0;
  const demande = el('button', { type: 'button', class: 'bouton-indice', hidden: '' }, '💡 Besoin d\'un indice ?');
  demande.addEventListener('click', () => { demande.hidden = true; aide.suivant(); });
  const rangee = (elf, k, liste, contenu) => el('div', { class: 'cadeaux' }, ...liste.map((x) => {
    const b = el('button', { type: 'button', class: `cadeau${k ? '' : ' pays-choix-en'}`, lang: 'en', 'aria-pressed': String(choix[elf]?.[k] === x), 'aria-label': `${elf} : ${x}` }, contenu(x));
    b.addEventListener('click', () => {
      choix[elf] = Object.assign(['', ''], choix[elf]);
      choix[elf][k] = x;
      ecrire(etat);
      b.parentElement.querySelectorAll('.cadeau').forEach((y) => y.setAttribute('aria-pressed', String(y === b)));
      message.replaceChildren();
    });
    return b;
  }));
  const lignes = e.elves.map((elf) => el('div', { class: 'ligne-enfant ligne-elf-en', role: 'group', 'aria-label': elf },
    el('div', { class: 'enfant' }, el('span', { class: 'emoji-elf-en', 'aria-hidden': 'true' }, '🧝'), el('strong', { lang: 'en' }, elf)),
    el('div', { class: 'choix-elf-en' }, rangee(elf, 0, e.countries, (x) => x), rangee(elf, 1, e.presents, (x) => el('span', { class: 'emoji', 'aria-hidden': 'true' }, e.emoji[x])))));
  const verifier = bouton('✓ Vérifier', () => {
    if (e.elves.some((x) => !choix[x]?.[0] || !choix[x]?.[1])) { message.className = 'message-cadenas'; message.textContent = 'Choisissez un pays et un cadeau pour chaque lutin.'; return; }
    if (e.elves.every((x) => choix[x][0] === e.solution[x][0] && choix[x][1] === e.solution[x][1])) { juste(message); return setTimeout(gagne, 900); }
    croix(message);
    secouer(verifier);
    if (++rates % 3 === 0) demande.hidden = false;
  });
  return el('div', { class: 'deux-colonnes' },
    el('div', {}, consigne('Lisez les indices. Remplissez la grille de votre brouillon.'),
      el('ol', { class: 'aanwijzingen', lang: 'en' }, ...e.clues.map((a) => el('li', {}, a)))),
    el('div', {}, parle(e.vraag, 'reflechit'), ...lignes, verifier, message, demande, aide));
}

// ---------- Riddle 3 : l'intrus ----------
function riddle3() {
  const e = donnees(), aide = hulp(e.indices);
  return el('div', { class: 'deux-colonnes' },
    el('div', {}, parle(e.uitleg, 'elf'),
      el('ol', { class: 'intrus-en', lang: 'en' }, ...e.lignes.map((l) => el('li', {}, ...l.mots.map((m) => el('span', {}, m)))))),
    el('div', {}, consigne('Quel mot forment les premières lettres des intrus ?'), verrou(e.woord, 'Mot secret', aide), aide));
}

// ---------- Riddle 4 : la carte (toucher le pays d'arrivée, puis écrire la langue) ----------
function riddle4() {
  const e = donnees(), aide = hulp(e.indices);
  const message = el('p', { class: 'message-cadenas', 'aria-live': 'polite' });
  const vol = el('ol', { class: 'etappes-en', lang: 'en' }, ...etapesVol(e.stages).map((t) => el('li', {}, t)));
  if (etat.sous === 0) {
    // La carte prend toute la largeur : les noms des pays restent lisibles (20 px) sans être coupés.
    return [el('div', { class: 'deux-colonnes' }, el('div', {}, vol, consigne('Ne comptez pas la case où se trouve le traîneau.')), parle(e.vraag, 'reflechit')),
      carte(e, { toucher: (nom, bt) => (nom === e.country ? (juste(message), setTimeout(() => changer({ sous: 1 }), 700)) : (croix(message), secouer(bt))) }), message, aide];
  }
  return [el('div', { class: 'deux-colonnes' },
    el('div', {}, el('p', { class: 'mot-grand', lang: 'en' }, `${e.country[0].toUpperCase()}${e.country.slice(1)}!`), parle(e.vraag2, 'reflechit')),
    verrou(EN.riddle4.countries[e.country].language, 'Langue', aide)), carte(e, { trouve: e.country }), aide];
}
// ---------- Riddle 5 : les mots mélangés ----------
function riddle5() {
  const e = donnees(), aide = hulp(e.indices);
  const lignes = e.words.map((w, k) => el('li', {}, el('strong', { class: 'melange-en' }, w.mixed.split('').join(' ')),
    el('span', { class: 'cases-en', 'aria-label': `${w.word.length} lettres, la lettre ${w.place} va dans la case ${k + 1}` },
      ...Array.from({ length: w.word.length }, (_, i) => el('span', { class: i === w.place - 1 ? 'num-en' : '' }, i === w.place - 1 ? String(k + 1) : '')))));
  return el('div', { class: 'deux-colonnes' },
    el('div', {}, parle(e.uitleg, 'elf'), el('ol', { class: 'anagrammes-en' }, ...lignes)),
    el('div', {}, consigne('Les lettres des cases 1 à 6 donnent le mot secret.'), verrou(e.answer, 'Mot secret', aide), aide));
}

// ---------- Riddle 6 : les calculs en images ----------
function riddle6() {
  const e = donnees(), aide = hulp(e.indices);
  return el('div', { class: 'deux-colonnes' },
    el('div', { class: 'sommes-en' }, ...sommes(e).map(([ids, r]) => somme(ids, r)), el('hr'), somme(['present', 'bell', 'star', 'star'], '?')),
    el('div', {}, parle(e.vraag, 'reflechit'), verrou(e.answer, 'Réponse en anglais', aide), aide));
}

// ---------- The chest ----------
function chest() {
  const e = donnees(), aide = hulp(e.indices);
  const telefoon = etat.choix.lu
    ? parle(e.message, 'telefoon')
    : el('div', { class: 'telefoon-noel' }, el('span', { class: 'grand-emoji', 'aria-hidden': 'true' }, '📞'),
      consigne('Le téléphone sonne !'), bouton('Read the message', () => changer({ choix: { lu: true } })));
  return el('div', { class: 'deux-colonnes chiffres-noel' },
    el('div', {}, el('div', { class: 'kist-noel' }, coffre(false)), telefoon),
    el('div', {}, consigne('Trouvez le code du coffre.'), verrou(codeFinal(etat.v), 'Code du coffre', aide, gagne, true), aide));
}
function ecranVictoire() {
  return [
    el('div', { class: 'victoire-noel' }, coffre(true)),
    el('div', { class: 'etoiles-fin-noel' }, ...ETOILES.map((n) => etoile(n, true, etat.v))),
    parle(EN.chest.victoire, 'bravo'),
    bouton('Notre diplôme ➜', () => changer({ phase: 'diplome' })),
  ];
}
function ecranDiplome() {
  const g = EN.groupes[etat.groupe - 1];
  return el('div', { class: 'diplome-noel' },
    el('p', { class: 'surtitre', lang: 'en' }, 'Santa\'s diploma'),
    el('div', { class: 'image-diplome-noel' }, image(g.beeld, g.emoji)),
    titre(g.naam),
    el('div', { class: 'etoiles-fin-noel' }, ...ETOILES.map((n) => etoile(n, false))),
    el('p', { class: 'mot-secret-noel' }, 'Secret word: ', el('strong', { lang: 'en' }, EN.motSecret)),
    el('p', { class: 'signature-noel', lang: 'en' }, 'Mr Noé'),
    consigne(EN.chest.diplome));
}

const JEUX = { letter, riddle1, riddle2, riddle3, riddle4, riddle5, riddle6, chest };

if (main) demarrer();
