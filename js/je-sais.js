// « Je sais déjà… » (cahier 7.21, accepté par l'enseignant le 2026-12-24) : deux ou trois phrases par chapitre (section [je-sais]) ;
// l'élève coche ce qu'il sait faire, ou va s'entraîner. Coches gardées sur l'appareil seulement (cahier §2 règle 5), jamais envoyées.
import { el, icone } from './outils.js?v=1c477f7f';

const CLE = 'je-sais';
export function lireCoches() {
  try {
    const l = JSON.parse(localStorage.getItem(CLE));
    return new Set(Array.isArray(l) ? l.filter((x) => typeof x === 'string') : []);
  } catch {
    return new Set(); // bloqué, vide ou abîmé
  }
}
function garder(coches) {
  try { localStorage.setItem(CLE, JSON.stringify([...coches])); } catch { /* refusé : les coches ne vivent que le temps de la page */ }
}

const NOMS = { comprends: 'Relis la leçon', decouvre: 'Revois les cartes', entraine: 'Entraîne-toi', verifie: 'Vérifie-toi', joue: 'Va jouer' };
const ICONES = { comprends: 'ampoule', decouvre: 'oeil', entraine: 'crayon', verifie: 'etoile', joue: 'puzzle' };

// « entraine/ordre » -> chapitre.html?…&rubrique=entraine&exercice=ordre ; pour « joue/… », c'est un jeu.
export function adresse(lien, base) {
  const [rubrique, detail] = lien.split('/');
  return `${base}&rubrique=${rubrique}${detail ? `&${rubrique === 'joue' ? 'jeu' : 'exercice'}=${detail}` : ''}`;
}

// `chapitre` : « nl/p3/kleuren » ; `base` : son adresse sans la rubrique. Rien si le chapitre n'a pas de phrase.
export function blocJeSais(phrases, chapitre, base, ouvert) {
  if (!phrases.length) return '';
  const coches = lireCoches();
  const cle = (p) => `${chapitre}/${p.id}`;
  const compte = el('span', { class: 'compte-je-sais' });
  const compter = () => {
    const n = phrases.filter((p) => coches.has(cle(p))).length;
    compte.textContent = `${n} / ${phrases.length}`;
    compte.setAttribute('aria-label', `${n} sur ${phrases.length}`);
  };
  const lignes = phrases.map((p) => {
    const rubrique = p.lien.split('/')[0];
    const b = el('button', { type: 'button', class: 'case-je-sais' }, el('span', { class: 'coche-je-sais' }, icone('coche')), el('span', {}, p.texte));
    const peindre = () => b.setAttribute('aria-pressed', String(coches.has(cle(p))));
    b.addEventListener('click', () => {
      if (!coches.delete(cle(p))) coches.add(cle(p));
      garder(coches);
      peindre();
      compter();
    });
    peindre();
    return el('li', {}, b, el('a', { class: 'action secondaire', href: adresse(p.lien, base) }, icone(ICONES[rubrique]), NOMS[rubrique]));
  });
  compter();
  return el('details', { class: 'conseil je-sais', open: ouvert && '' },
    el('summary', {}, icone('coche'), 'Je sais déjà…', compte),
    el('p', {}, 'Touche ce que tu sais faire.'), el('ul', {}, ...lignes));
}
