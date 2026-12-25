// Question en deux touchers, l'objet puis sa couleur : « Les voitures » et « Habille le personnage » (cahier 7.4).
// Seconde chance à chaque étape dans « Je m'entraîne », un seul essai dans « Je vérifie » (`verifie`).
import { el, icone } from './outils.js?v=1c477f7f';
import { compteur, bravo } from './exercices.js?v=1c477f7f';
import { avatar } from './avatar.js?v=1c477f7f';

// `premiers` et `seconds` : les boutons de chaque étape (`b.juste` dit le bon) ; `corps` : ce qui les contient, à afficher.
// `fini` est appelé quand la couleur est trouvée (ou montrée). Sans `lecteur`, `phrase` est l'énoncé ; avec lui, elle s'écrit après.
export function questionDeuxEtapes({ classe, consigne: [ic, texte], lecteur, phrase, langue, premiers, seconds, corps, fini }, verifie, rang, total, fin) {
  const ecrit = el('p', { class: 'phrase', lang: langue }, phrase);
  ecrit.hidden = !!lecteur;
  const titre = el('h2', { class: 'consigne', tabindex: '-1' }, icone(ic), texte);
  const retour = el('p', { class: 'retour-ex', 'aria-live': 'polite' });
  const av = avatar('neutre');
  av.hidden = true; // l'avatar n'apparaît qu'après une réponse
  const message = el('div', { class: 'message-ex' }, av, retour);
  const suite = el('button', { type: 'button', class: 'action', hidden: '' }, rang === total ? 'Terminer' : 'Suivant', icone('droite'));
  let premierCoup = true;
  let montree = false; // une bonne réponse a dû être montrée : le son la redit
  suite.addEventListener('click', () => fin(premierCoup));
  const dire = (ic2, mots, pose) => { retour.replaceChildren(icone(ic2), mots); av.hidden = false; av.pose(pose); };
  const marquer = (b, juste) => { b.classList.add(juste ? 'juste' : 'faux'); b.prepend(el('span', { class: 'marque-ex' }, icone(juste ? 'coche' : 'croix'))); };

  function etape(boutons, apres) {
    let essais = 0;
    const finir = () => { for (const x of boutons) x.disabled = true; apres(); };
    for (const b of boutons) {
      b.addEventListener('click', () => {
        marquer(b, b.juste);
        b.disabled = true;
        if (b.juste) { dire('sourire', bravo(), 'content'); return finir(); }
        premierCoup = false;
        essais += 1;
        if (!verifie && essais < 2) return dire('tourner', 'Essaie encore !', 'reflechit');
        const bonne = boutons.find((x) => x.juste);
        marquer(bonne, true);
        bonne.classList.add('montree');
        montree = true;
        dire('bulle', verifie ? 'Pas grave, continue !' : 'Voici la bonne réponse.', verifie ? 'encourage' : 'explique');
        finir();
      });
    }
  }
  for (const b of seconds) b.disabled = true;
  etape(premiers, () => {
    premiers.find((b) => b.juste).classList.add('choisie');
    for (const b of seconds) b.disabled = false;
    seconds[0].focus({ preventScroll: true });
  });
  etape(seconds, () => {
    fini();
    ecrit.hidden = false;
    if (montree) lecteur?.jouer(); // pas après une bonne réponse (demande du 2026-11-26) ; après un toucher : permis sur iPhone
    if (rang === total && !premierCoup) suite.firstChild.textContent = 'Suivant'; // elle repassera
    suite.hidden = false;
    suite.focus();
  });

  const zone = el('div', { class: `exercice ${classe}` },
    el('div', { class: 'tete-ex' }, titre, compteur(rang, total)),
    el('div', { class: 'enonce' }, el('div', { class: 'pile' }, lecteur || '', ecrit)),
    ...corps, message, suite);
  zone.titre = titre;
  zone.suite = suite;
  return zone;
}
