// Page enseignant de l'escape game : solutions, codes, remise à zéro, mode d'emploi. Protégée par un simple code PIN.
import { el } from '../js/outils.js?v=b86dbdaa';
import { DONNEES as D } from './donnees.js?v=b86dbdaa';
import { saisieCode, effacer, lire, etoile, getal, reponses, etapes } from './commun.js?v=b86dbdaa';

const main = document.querySelector('main');

function demanderPin() {
  main.replaceChildren(el('h1', { tabindex: '-1' }, 'Page enseignant'), el('p', { class: 'consigne-noel' }, 'Tapez le code.'),
    saisieCode({ longueur: D.pin.length, valider: (c) => c === D.pin && (page(), true) }));
}

const td = (...x) => el('td', {}, ...x);
const th = (x) => el('th', { scope: 'col' }, x);

// Les solutions d'un groupe : chaque groupe a ses propres réponses (décidé le 2026-12-13) ; court = version courte.
function tableauGroupe(g, i, court = false) {
  const r = reponses(g.variante, court);
  return el('table', { class: 'solutions' },
    el('caption', { lang: 'nl' }, `Groupe ${i + 1} · ${g.naam} (variante ${g.variante}${court ? ', version courte' : ''})`),
    el('thead', {}, el('tr', {}, th('Étape'), th('Solution'), th('Étoile'), th('Secours'))),
    el('tbody', {}, ...etapes(court).map((n, k) => {
      const ster = D[n].ster;
      return el('tr', {}, el('th', { scope: 'row', lang: 'nl' }, `${k}. ${D[n].titel || 'De brief'}`),
        td(n === 'accueil' ? D.accueil.antwoord : el('strong', { class: n === 'finale' ? 'code' : null }, r[n])),
        td(ster ? el('span', { class: 'etoile-tableau' }, etoile(ster, false), ` ${ster} = ${getal(ster, g.variante)}`) : n === 'accueil' ? `brief = ${D.accueil.antwoord}` : '—'),
        td(D[n].secours));
    })));
}

function page() {
  const sauve = lire();
  const tableaux = D.groupes.map((g, i) => tableauGroupe(g, i));
  const courts = D.groupes.map((g, i) => tableauGroupe(g, i, true));
  // Le groupe de cette tablette en premier.
  if (sauve?.groupe) [tableaux, courts].forEach((t) => t.unshift(...t.splice(sauve.groupe - 1, 1)));

  const etatTablette = el('p', {}, sauve ? `Cette tablette joue pour le groupe ${sauve.groupe}${sauve.court ? ', version courte' : ''} (étape ${sauve.etape} sur ${etapes(sauve.court).length - 1}).` : 'Cette tablette n\'a pas de partie en cours.');
  const reset = el('button', { type: 'button', class: 'bouton-principal' }, 'Remettre cette tablette à zéro');
  const confirmer = el('button', { type: 'button', class: 'bouton-principal danger', hidden: '' }, 'Oui, tout effacer sur cette tablette');
  reset.addEventListener('click', () => { confirmer.hidden = false; confirmer.focus(); });
  confirmer.addEventListener('click', () => { effacer(); confirmer.hidden = true; etatTablette.textContent = 'Tablette prête ✓'; });

  main.replaceChildren(
    el('h1', { tabindex: '-1' }, 'Escape game de Noël · page enseignant'),
    el('h2', {}, 'Cette tablette'), etatTablette, reset, confirmer,
    el('h2', {}, 'Version longue : solutions et codes de secours'),
    el('p', {}, 'Bouton 🔑 en bas à droite du jeu, puis le code de secours : l\'étape en cours est validée. Chaque groupe a ses propres réponses ; les codes de secours sont les mêmes pour tous.'),
    ...tableaux,
    el('h2', {}, 'Version courte (30 à 40 minutes) : solutions'),
    el('p', {}, 'Adresse avec « &court=1 » (cartes QR et dossiers courts) : la lettre, les énigmes 1 à 4, puis le coffre. Mêmes réponses et mêmes codes de secours ; seul le code du coffre change.'),
    ...courts,
    el('p', {}, 'Mot secret du diplôme : ', el('strong', {}, D.motSecret)),
    el('h2', {}, 'Pages à imprimer'),
    el('p', {}, el('a', { href: 'imprimer/index.html' }, 'Toutes les pages à imprimer'), ' : cartes QR, dossiers des groupes, fiche solutions (versions longue et courte).'),
    el('h2', {}, 'Le jour J'),
    el('ol', { class: 'mode-emploi' }, ...[
      'Avant la classe : scannez la carte RESET sur chaque tablette.',
      'Lisez la lettre en classe (10 min).',
      'Donnez à chaque groupe son dossier ; chaque groupe scanne sa carte QR.',
      'Pendant le jeu : circulez ; 🔑 + code de secours si un groupe est vraiment bloqué.',
      'À la fin : vérifiez le diplôme et le mot secret, puis donnez la surprise.',
      `Entre deux classes : sur chaque tablette, 🔑 puis le code ${D.pin} (ou la carte RESET), « Oui, tout effacer » ; dossiers neufs (les élèves écrivent sur les feuilles).`,
    ].map((t) => el('li', {}, t))),
    el('p', {}, el('a', { href: 'reset.html' }, 'Page RESET'), ' · ', el('a', { href: './?groupe=1&v=A' }, 'Jouer comme le groupe 1'), ' · ', el('a', { href: './?groupe=1&v=A&court=1' }, 'Version courte, groupe 1')));
  main.querySelector('h1').focus();
}

demanderPin();
