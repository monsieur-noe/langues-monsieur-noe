// Page enseignant de la version anglaise P6 : solutions, codes de secours, remise à zéro, mode d'emploi. Code PIN 2512.
import { el } from '../js/outils.js?v=a1820ede';
import { EN } from './donnees.js?v=a1820ede';
import { effacer, lire, etoile, getal, reponses, ETAPES } from './commun-en.js?v=a1820ede';
import { saisieCode } from '../escape-noel/commun.js?v=a1820ede';

const main = document.querySelector('main');

function demanderPin() {
  main.replaceChildren(el('h1', { tabindex: '-1' }, 'Page enseignant'), el('p', { class: 'consigne-noel' }, 'Tapez le code.'),
    saisieCode({ longueur: EN.pin.length, valider: (c) => c === EN.pin && (page(), true) }));
}

const td = (...x) => el('td', {}, ...x);
const th = (x) => el('th', { scope: 'col' }, x);

function tableauGroupe(g, i) {
  const r = reponses(g.variante);
  return el('table', { class: 'solutions' },
    el('caption', { lang: 'en' }, `Groupe ${i + 1} · ${g.naam} (variante ${g.variante})`),
    el('thead', {}, el('tr', {}, th('Étape'), th('Solution'), th('Étoile'), th('Secours'))),
    el('tbody', {}, ...ETAPES.map((n, k) => {
      const ster = EN[n].ster;
      return el('tr', {}, el('th', { scope: 'row', lang: 'en' }, `${k}. ${EN[n].titel}`),
        td(el('strong', { class: n === 'chest' ? 'code' : null }, r[n])),
        td(ster ? el('span', { class: 'etoile-tableau' }, etoile(ster, false), ` ${EN.kleuren[ster]} = ${getal(ster, g.variante)}`) : n === 'letter' ? `letter = ${r.letter}` : '—'),
        td(EN[n].secours));
    })));
}

function page() {
  const sauve = lire();
  const tableaux = EN.groupes.map((g, i) => tableauGroupe(g, i));
  if (sauve?.groupe) tableaux.unshift(...tableaux.splice(sauve.groupe - 1, 1)); // le groupe de cette tablette en premier

  const etatTablette = el('p', {}, sauve ? `Cette tablette joue pour le groupe ${sauve.groupe} (étape ${sauve.etape} sur ${ETAPES.length - 1}).` : 'Cette tablette n\'a pas de partie anglaise en cours.');
  const reset = el('button', { type: 'button', class: 'bouton-principal' }, 'Remettre cette tablette à zéro');
  const confirmer = el('button', { type: 'button', class: 'bouton-principal danger', hidden: '' }, 'Oui, tout effacer sur cette tablette');
  reset.addEventListener('click', () => { confirmer.hidden = false; confirmer.focus(); });
  confirmer.addEventListener('click', () => { effacer(); confirmer.hidden = true; etatTablette.textContent = 'Tablette prête ✓'; });

  main.replaceChildren(
    el('h1', { tabindex: '-1' }, 'Santa\'s Big Riddle (anglais, P6) · page enseignant'),
    el('h2', {}, 'Cette tablette'), etatTablette, el('p', {}, 'La partie anglaise est gardée à part : elle n\'efface pas une partie néerlandaise, et inversement.'), reset, confirmer,
    el('h2', {}, 'Solutions et codes de secours'),
    el('p', {}, 'Bouton 🔑 en bas à droite du jeu, puis le code de secours : l\'étape en cours est validée. Chaque groupe a ses propres réponses ; les codes de secours sont les mêmes pour tous.'),
    ...tableaux,
    el('p', {}, 'Mot secret du diplôme : ', el('strong', {}, EN.motSecret)),
    el('h2', {}, 'Pages à imprimer'),
    el('p', {}, el('a', { href: 'imprimer/index.html' }, 'Toutes les pages à imprimer'), ' : cartes QR, dossiers des groupes (star card, glossaire, brouillon), solutions et indices.'),
    el('h2', {}, 'Le jour J'),
    el('ol', { class: 'mode-emploi' }, ...[
      'Avant la classe : scannez la carte RESET anglaise sur chaque tablette.',
      'Donnez à chaque groupe son dossier ; chaque groupe scanne sa carte QR. La lettre du Père Noël s\'affiche sur la tablette.',
      'Pendant le jeu : circulez ; 🔑 + code de secours si un groupe est vraiment bloqué.',
      'À la fin : vérifiez le diplôme et le mot secret, puis donnez la surprise.',
      `Entre deux classes : sur chaque tablette, 🔑 puis le code ${EN.pin} (ou la carte RESET), « Oui, tout effacer » ; dossiers neufs (les élèves écrivent sur les feuilles).`,
    ].map((t) => el('li', {}, t))),
    el('p', {}, el('a', { href: 'reset.html' }, 'Page RESET'), ' · ', el('a', { href: './?groupe=1' }, 'Jouer comme le groupe 1')));
  main.querySelector('h1').focus();
}

demanderPin();
