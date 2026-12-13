// Briques de la version anglaise P6 : sauvegarde (sa propre clé), étapes, solutions, étoiles, bulles en anglais.
// Le reste (cadenas, indices, fenêtre, sapin) vient de ../escape-noel/commun.js.
import { el } from '../js/outils.js?v=fd4f8c8d';
import { EN } from './donnees.js?v=fd4f8c8d';
import { svg, pointsEtoile } from '../escape-noel/commun.js?v=fd4f8c8d';
import { DONNEES as D } from '../escape-noel/donnees.js?v=fd4f8c8d';

// ---------- Sauvegarde sur la tablette : clé à part, pour ne jamais gêner la version néerlandaise ----------
export const CLE = 'escapeNoelEnP6';
export function lire() {
  try { return JSON.parse(localStorage.getItem(CLE)) || null; } catch { return null; }
}
export function ecrire(etat) {
  try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch { /* navigation privée : le jeu marche, sans reprise */ }
}
export function effacer() {
  try { localStorage.removeItem(CLE); } catch { /* rien à effacer */ }
}

export const ETAPES = ['letter', 'riddle1', 'riddle2', 'riddle3', 'riddle4', 'riddle5', 'riddle6', 'chest'];
export const ETOILES = ['groen', 'geel', 'rood', 'blauw', 'oranje', 'paars'];
// Une étape pour une variante : les lignes de « varianten[v] » s'ajoutent aux lignes communes.
export const etape = (nom, v) => ({ ...EN[nom], ...EN[nom].varianten[v] });
export const getal = (ster, v) => EN.sterren[v][ster];
export const codeFinal = (v) => String(etape('letter', v).getal) + etape('chest', v).sterren.map((s) => getal(s, v)).join('');

// Les réponses d'une variante, étape par étape (page enseignant, fiche solutions, test).
export function reponses(v) {
  const e = (n) => etape(n, v);
  const r4 = e('riddle4');
  return {
    letter: String(e('letter').getal),
    riddle1: `key ${e('riddle1').key} · ${e('riddle1').message}`,
    riddle2: Object.entries(e('riddle2').solution).map(([elf, [c, p]]) => `${elf} ${c} ${p}`).join(' · '),
    riddle3: e('riddle3').woord,
    riddle4: `${r4.country} · ${EN.riddle4.countries[r4.country].language}`,
    riddle5: e('riddle5').answer,
    riddle6: e('riddle6').answer,
    chest: codeFinal(v),
  };
}

// ---------- Étoile de couleur avec son chiffre (couleur de la version néerlandaise, nom anglais) ----------
export function etoile(nom, avecChiffre = true, v = 'A') {
  const n = getal(nom, v);
  return svg('0 0 200 200', `<polygon points="${pointsEtoile(100, 106, 96)}" fill="${D.sterren[nom].kleur}" stroke="#13203b" stroke-width="7" stroke-linejoin="round"/>`
    + (avecChiffre ? `<circle cx="100" cy="112" r="38" fill="#fff" stroke="#13203b" stroke-width="5"/><text x="100" y="131" text-anchor="middle" font-size="56" font-weight="700" fill="#13203b">${n}</text>` : ''),
  avecChiffre ? `Star ${EN.kleuren[nom]} : ${n}` : `Star ${EN.kleuren[nom]}`);
}

// ---------- Images : celles de la version néerlandaise (../escape-noel/images/<id>.png), sinon l'emoji ----------
export function image(id, emoji, { racine = '../escape-noel/' } = {}) {
  const img = el('img', { src: `${racine}images/${id}.png`, alt: '', class: 'dessin-noel', draggable: 'false' });
  img.addEventListener('error', () => img.replaceWith(el('span', { class: 'emoji', 'aria-hidden': 'true' }, emoji)), { once: true });
  return img;
}
// Bulle du Père Noël (ou d'un lutin) avec un texte anglais.
export function parle(texte, pose = 'bonjour') {
  const portrait = pose === 'elf' ? image('elf', '🧝') : image(D.kerstmanPoses[pose], '🎅');
  return el('div', { class: 'bulle-kerstman' }, el('div', { class: 'portrait' }, portrait),
    el('div', { class: 'bulle-noel' }, el('p', { lang: 'en' }, texte)));
}
// Le code secret : chaque lettre avancée de k places (après Z, A).
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const cesar = (texte, k) => texte.replace(/[A-Z]/g, (c) => ABC[(ABC.indexOf(c) + k) % 26]);
export { ABC };

// ---------- Riddle 4 : la carte (écran et feuille de brouillon) ; toucher(nom, bouton) rend les pays touchables ----------
export function carte(r, { toucher = null, trouve = '' } = {}) {
  const pays = new Map(Object.entries(r.countries).map(([nom, c]) => [c.plek.join(','), nom]));
  const cellule = (a, b) => {
    if (a === r.start[0] && b === r.start[1]) return el('td', { class: 'pool-en' }, el('span', { class: 'emoji', 'aria-hidden': 'true' }, '🛷'), el('span', { lang: 'en' }, 'North Pole'));
    const nom = pays.get(`${a},${b}`);
    if (!nom) return el('td', { class: 'mer-en' });
    const texte = r.countries[nom].nom;
    if (!toucher) return el('td', { class: `pays-en${nom === trouve ? ' trouve' : ''}` }, el('span', { lang: 'en' }, texte));
    const bt = el('button', { type: 'button', class: 'pays-carte-en', lang: 'en' }, texte);
    bt.addEventListener('click', () => toucher(nom, bt));
    return el('td', { class: 'pays-en' }, bt);
  };
  const rose = svg('0 0 100 100', '<path d="M50 6l8 36-8 8-8-8zM50 94l-8-36 8-8 8 8zM94 50l-36 8-8-8 8-8zM6 50l36-8 8 8-8 8z" fill="#fff" stroke="#13203b" stroke-width="3" stroke-linejoin="round"/>', 'Rose des vents');
  return el('div', { class: 'carte-en' },
    el('table', { class: 'kaart-en', 'aria-label': 'Carte : 6 rangées, 7 colonnes' }, el('tbody', {}, ...[1, 2, 3, 4, 5, 6].map((a) => el('tr', {}, ...[1, 2, 3, 4, 5, 6, 7].map((b) => cellule(a, b)))))),
    el('div', { class: 'rose-en', lang: 'en' }, el('span', {}, 'north'), el('div', {}, el('span', {}, 'west'), rose, el('span', {}, 'east')), el('span', {}, 'south')));
}
export const etapesVol = (stages) => stages.map(([d, n]) => `Fly ${n} ${n === 'one' ? 'square' : 'squares'} ${d}.`);

// ---------- Riddle 6 : les sommes en images ----------
const OBJETS = { present: '🎁', bell: '🔔', star: '⭐' };
export function somme(ids, res) {
  return el('div', { class: 'somme-en' }, ...ids.flatMap((id, k) => [k ? el('span', { class: 'op-en' }, '+') : '', el('span', { class: 'objet-en', role: 'img', 'aria-label': `the ${id}`, lang: 'en' }, OBJETS[id])]),
    el('span', { class: 'op-en' }, '='), el('strong', { class: 'resultat-en' }, String(res)));
}
export const sommes = (v) => [[['present', 'present', 'present'], v.present * 3], [['present', 'bell', 'bell'], v.present + v.bell * 2], [['bell', 'star', 'star'], v.bell + v.star * 2]];
