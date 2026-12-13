// Page enseignant de l'escape game : solutions, codes, remise à zéro, mode d'emploi. Protégée par un simple code PIN.
import { el } from '../js/outils.js?v=fc1ef3a3';
import { DONNEES as D } from './donnees.js?v=fc1ef3a3';
import { saisieCode, effacer, lire, codeFinal, etoile } from './commun.js?v=fc1ef3a3';

const main = document.querySelector('main');

function demanderPin() {
  main.replaceChildren(el('h1', { tabindex: '-1' }, 'Page enseignant'), el('p', { class: 'consigne-noel' }, 'Tapez le code.'),
    saisieCode({ longueur: D.pin.length, valider: (c) => c === D.pin && (page(), true) }));
}

const td = (...x) => el('td', {}, ...x);
const th = (x) => el('th', { scope: 'col' }, x);
function ligne(etape, nom, solution, ster) {
  return el('tr', {}, el('th', { scope: 'row' }, etape), td(nom), td(solution),
    td(ster ? el('span', { class: 'etoile-tableau' }, etoile(ster, false), ` ${ster} = ${D.sterren[ster].getal}`) : etape === 0 ? `brief = ${D.accueil.antwoord}` : '—'),
    td(el('strong', {}, D[{ 0: 'accueil', 7: 'finale' }[etape] || `enigme${etape}`].secours)));
}

function page() {
  const e3 = D.enigme3.oplossing;
  const e2 = D.enigme2.mots.map((m) => m.antwoord).join(', ');
  const tableau = el('table', { class: 'solutions' },
    el('thead', {}, el('tr', {}, th('Étape'), th('Énigme'), th('Solution'), th('Étoile'), th('Code de secours'))),
    el('tbody', {},
      ligne(0, 'De brief', D.accueil.antwoord),
      ligne(1, D.enigme1.titel, D.enigme1.antwoord, D.enigme1.ster),
      ligne(2, D.enigme2.titel, e2, D.enigme2.ster),
      ligne(3, D.enigme3.titel, Object.entries(e3).map(([k, c]) => `${k} → ${c}`).join(' · '), D.enigme3.ster),
      ligne(4, D.enigme4.titel, `${D.enigme4.antwoord} (stal « zeven »)`, D.enigme4.ster),
      ligne(5, D.enigme5.titel, D.enigme5.antwoord, D.enigme5.ster),
      ligne(6, D.enigme6.titel, `${D.enigme6.etappes.map((x) => x.antwoord).join(' · ')} → maison ${D.enigme6.antwoord}`, D.enigme6.ster),
      ligne(7, D.finale.titel, 'voir les codes finaux', null)));
  const variantes = [...new Set(D.groupes.map((g) => g.variante))].sort();
  const codes = el('table', { class: 'solutions' },
    el('thead', {}, el('tr', {}, th('Variante'), th('Groupes'), th('Étoiles citées'), th('Code final'))),
    el('tbody', {}, ...variantes.map((v) => el('tr', {}, el('th', { scope: 'row' }, v),
      td(D.groupes.map((g, i) => g.variante === v ? `${i + 1} (${g.naam})` : '').filter(Boolean).join(', ')),
      td(`brief, ${D.finale.berichten[v].sterren.join(', ')}`), td(el('strong', { class: 'code' }, codeFinal(v)))))));

  const sauve = lire();
  const etatTablette = el('p', {}, sauve ? `Cette tablette joue pour le groupe ${sauve.groupe} (étape ${sauve.etape} sur 7).` : 'Cette tablette n\'a pas de partie en cours.');
  const reset = el('button', { type: 'button', class: 'bouton-principal' }, 'Remettre cette tablette à zéro');
  const confirmer = el('button', { type: 'button', class: 'bouton-principal danger', hidden: '' }, 'Oui, tout effacer sur cette tablette');
  reset.addEventListener('click', () => { confirmer.hidden = false; confirmer.focus(); });
  confirmer.addEventListener('click', () => { effacer(); confirmer.hidden = true; etatTablette.textContent = 'Tablette prête ✓'; });

  main.replaceChildren(
    el('h1', { tabindex: '-1' }, 'Escape game de Noël · page enseignant'),
    el('h2', {}, 'Cette tablette'), etatTablette, reset, confirmer,
    el('h2', {}, 'Solutions et codes de secours'),
    el('p', {}, 'Bouton 🔑 en bas à droite du jeu, puis le code de secours : l\'étape en cours est validée.'),
    tableau,
    el('h2', {}, 'Codes finaux'), codes,
    el('p', {}, 'Mot secret du diplôme : ', el('strong', {}, D.motSecret)),
    el('h2', {}, 'Pages à imprimer'),
    el('p', {}, el('a', { href: 'imprimer/index.html' }, 'Toutes les pages à imprimer'), ' : cartes QR, dossiers des groupes, fiche solutions.'),
    el('h2', {}, 'Le jour J'),
    el('ol', { class: 'mode-emploi' }, ...[
      'Avant la classe : scannez la carte RESET sur chaque tablette.',
      'Lisez la lettre en classe (10 min).',
      'Donnez à chaque groupe son dossier ; chaque groupe scanne sa carte QR.',
      'Pendant le jeu : circulez ; 🔑 + code de secours si un groupe est vraiment bloqué.',
      'À la fin : vérifiez le diplôme et le mot secret, puis donnez la surprise.',
      `Entre deux classes : sur chaque tablette, 🔑 puis le code ${D.pin} (ou la carte RESET), « Oui, tout effacer » ; dossiers neufs (les élèves écrivent sur les feuilles).`,
    ].map((t) => el('li', {}, t))),
    el('p', {}, el('a', { href: 'reset.html' }, 'Page RESET'), ' · ', el('a', { href: './?groupe=1&v=A' }, 'Jouer comme le groupe 1')));
  main.querySelector('h1').focus();
}

demanderPin();
