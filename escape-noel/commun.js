// Briques communes de l'escape game de Noël : sauvegarde, images, cadenas, indices, étoiles, sapin. Aucun son (décidé le 2026-12-11).
import { el } from '../js/outils.js?v=8008ed95';
import { DONNEES as D } from './donnees.js?v=8008ed95';

// ---------- Sauvegarde sur la tablette (une seule clé, aucune donnée personnelle) ----------
export const CLE = 'escapeNoel2026';
export function lire() {
  try { return JSON.parse(localStorage.getItem(CLE)) || null; } catch { return null; }
}
export function ecrire(etat) {
  try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch { /* navigation privée : le jeu marche, sans reprise */ }
}
export function effacer() {
  try { localStorage.removeItem(CLE); } catch { /* rien à effacer */ }
}

// Une étape pour une variante (groupe) : les lignes de « varianten[v] » remplacent celles de la variante A.
export const etape = (nom, v) => ({ ...D[nom], ...D[nom].varianten?.[v] });
// Le chiffre d'une étoile pour une variante : celui de son énigme (« getal »), sinon celui de « sterren ».
const ETAPES_ETOILES = ['enigme1', 'enigme2', 'enigme3', 'enigme4', 'enigme5', 'enigme6'];
export function getal(ster, v) {
  const nom = ETAPES_ETOILES.find((n) => D[n].ster === ster);
  return (nom && etape(nom, v).getal) ?? D.sterren[ster].getal;
}
// Les 12 objets de l'atelier d'une variante : l'objet qui manque pour ce groupe prend la place de celui de la variante A.
export function objetsAtelier(v) {
  const manque = etape('enigme1', v).antwoord.toLowerCase(), manqueA = D.enigme1.antwoord.toLowerCase();
  return D.enigme1.objets.map((o) => (o.id === manque ? { ...o, id: manqueA } : o));
}
// Les étapes du jeu : version longue, ou version courte (« &court=1 », demandée le 2026-12-13).
export const ETAPES = ['accueil', 'enigme1', 'enigme2', 'enigme3', 'enigme4', 'enigme5', 'enigme6', 'finale'];
export const etapes = (court) => (court ? D.finale.court.etapes : ETAPES);
// Les étoiles que la version peut gagner, dans l'ordre des énigmes.
export const etoilesJeu = (court) => ORDRE_ETOILES.filter((n) => etapes(court).some((e) => D[e].ster === n));
// Le message du téléphone d'une variante (celui de la version courte ne cite que ses étoiles).
export const bericht = (v, court) => (court ? D.finale.court.berichten : D.finale.berichten)[v];
// Le code final d'une variante : le chiffre de la lettre, puis les étoiles citées au téléphone.
export const codeFinal = (v, court = false) => D.accueil.antwoord + bericht(v, court).sterren.map((s) => getal(s, v)).join('');
// Les réponses d'une variante, étape par étape (page enseignant et fiche solutions).
const FLECHES = { rechts: '→', onder: '↓', links: '←', boven: '↑' };
export function reponses(v, court = false) {
  const e = (n) => etape(n, v);
  return {
    enigme1: e('enigme1').antwoord,
    enigme2: e('enigme2').mots.map((m) => m.antwoord).join(' · '),
    enigme3: Object.entries(e('enigme3').oplossing).map(([k, c]) => `${k} ${c}`).join(' · '),
    enigme4: `stal ${e('enigme4').antwoord}`,
    enigme5: e('enigme5').antwoord,
    enigme6: `${e('enigme6').etappes.map((x) => `${FLECHES[x.richting]}${x.antwoord}`).join(' ')} → huis ${e('enigme6').antwoord}`,
    finale: codeFinal(v, court),
  };
}

// Phrase néerlandaise { nl }.
export function phrase(t, classe = 'phrase-noel') {
  return el('div', { class: classe }, el('p', { lang: 'nl' }, t.nl));
}

// ---------- Images : images/<id>.png, sinon le dessin provisoire ----------
export function image(id, { secours, alt = '' } = {}) {
  const repli = () => secours ? secours() : el('span', { class: 'emoji', 'aria-hidden': alt ? null : 'true', role: alt ? 'img' : null, 'aria-label': alt || null }, D.woorden[id]?.emoji || '🎅');
  const img = el('img', { src: `images/${id}.png`, alt, class: 'dessin-noel', draggable: 'false' });
  img.addEventListener('error', () => img.replaceWith(repli()), { once: true });
  return img;
}
export function kerstman(pose) {
  return image(D.kerstmanPoses[pose], { secours: () => el('span', { class: 'emoji', 'aria-hidden': 'true' }, '🎅') });
}

// Bulle du Père Noël : dessin + texte néerlandais.
export function bulle(t, pose = 'bonjour') {
  return el('div', { class: 'bulle-kerstman' }, el('div', { class: 'portrait' }, kerstman(pose)), phrase(t, 'bulle-noel'));
}

// ---------- Étoile de couleur avec son chiffre ----------
const NS = 'http://www.w3.org/2000/svg';
export function svg(viewBox, html, label) {
  const s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', viewBox);
  if (label) { s.setAttribute('role', 'img'); s.setAttribute('aria-label', label); } else s.setAttribute('aria-hidden', 'true');
  s.innerHTML = html; // dessins écrits ici, jamais de texte venu d'ailleurs
  return s;
}
export const pointsEtoile = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
  return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`;
}).join(' ');
export function etoile(nom, avecChiffre = true, v = 'A') {
  const { kleur } = D.sterren[nom], getal_ = getal(nom, v);
  return svg('0 0 200 200', `<polygon points="${pointsEtoile(100, 106, 96)}" fill="${kleur}" stroke="#13203b" stroke-width="7" stroke-linejoin="round"/>`
    + (avecChiffre ? `<circle cx="100" cy="112" r="38" fill="#fff" stroke="#13203b" stroke-width="5"/><text x="100" y="131" text-anchor="middle" font-size="56" font-weight="700" fill="#13203b">${getal_}</text>` : ''),
  avecChiffre ? `${nomEtoile(nom)}: ${getal_}` : nomEtoile(nom));
}

// ---------- Barre de progression : un sapin, la lettre et 6 emplacements d'étoiles ----------
// « De groene ster » : la couleur s'accorde devant le nom (oranje ne change pas).
export const nomEtoile = (nom) => `De ${{ groen: 'groene', geel: 'gele', rood: 'rode', blauw: 'blauwe', paars: 'paarse' }[nom] ?? nom} ster`;
export const ORDRE_ETOILES = ['groen', 'geel', 'rood', 'blauw', 'oranje', 'paars'];
// faites = nombre d'étoiles gagnées ; avecLettre = la lettre est trouvée ; neuve = la dernière étoile vient d'être gagnée (elle s'allume).
// noms = les étoiles de la version (4 dans la version courte).
export function sapin(faites, avecLettre, neuve = false, noms = ORDRE_ETOILES) {
  const places = noms.length === 6 ? [[50, 30], [38, 52], [62, 52], [30, 74], [50, 76], [70, 74]] : [[50, 32], [38, 54], [62, 54], [50, 76]];
  const etoiles = noms.map((n, i) => {
    const [x, y] = places[i], gagne = faites > i;
    return `<polygon ${neuve && i === faites - 1 ? 'class="neuve-noel" ' : ''}points="${pointsEtoile(x, y, 9)}" fill="${gagne ? D.sterren[n].kleur : '#fff'}" stroke="#13203b" stroke-width="2" ${gagne ? '' : 'stroke-dasharray="3 2"'}/>`;
  }).join('');
  const lettre = avecLettre
    ? '<rect x="80" y="84" width="17" height="12" rx="2" fill="#fff" stroke="#13203b" stroke-width="2"/><path d="M80 85l8.5 6 8.5-6" fill="none" stroke="#13203b" stroke-width="2"/>'
    : '';
  return svg('0 0 100 100', `<path d="M50 8L80 88H20z" fill="#166534" stroke="#13203b" stroke-width="3" stroke-linejoin="round"/><rect x="44" y="88" width="12" height="10" fill="#92400e" stroke="#13203b" stroke-width="2.5"/>${etoiles}${lettre}`,
    `${faites} étoile${faites > 1 ? 's' : ''} sur ${noms.length}${avecLettre ? ', et la lettre' : ''}`);
}

// ---------- Indices : « Hulp van de Kerstman », 2 indices puis « Vraag het aan meester Noé! » ----------
// textes : version anglaise P6 (bouton et dernier message dans une autre langue).
export function hulp(indices, { knopTekst = D.hulpKnop, op = D.hulpOp, lang = 'nl' } = {}) {
  let vus = 0;
  const zone = el('div', { class: 'indices', 'aria-live': 'polite' });
  const knop = el('button', { type: 'button', class: 'bouton-hulp' }, el('span', { 'aria-hidden': 'true' }, '💡 '), el('span', { lang }, knopTekst));
  const suivant = () => {
    if (vus < indices.length) zone.append(el('p', { class: 'indice' }, `💡 ${indices[vus++]}`));
    else if (!zone.querySelector('.fin-indices')) zone.append(el('p', { class: 'indice fin-indices', lang }, `🙋 ${op}`));
    zone.lastElementChild.scrollIntoView?.({ block: 'nearest' });
  };
  knop.addEventListener('click', suivant);
  const boite = el('div', { class: 'hulp' }, knop, zone);
  boite.suivant = suivant;
  return boite;
}

// Petite secousse (erreur) : la classe est retirée puis remise pour rejouer l'animation à chaque erreur.
export function secouer(x) {
  x.classList.remove('secoue-noel');
  void x.offsetWidth;
  x.classList.add('secoue-noel');
}

// ---------- Cadenas à lettres ou à chiffres, avec clavier maison ----------
// ok() est appelé quand la réponse est juste. Après 3 essais ratés, il propose un indice (aide()).
export function cadenas({ antwoord, chiffres = false, ok, aide, label = 'Code' }) {
  const n = antwoord.length;
  let saisie = '', rates = 0;
  const cases = el('div', { class: `cases${n > 6 ? ' longues' : ''}`, role: 'group', 'aria-label': `${label} : ${n} ${chiffres ? 'chiffre' : 'lettre'}${n > 1 ? 's' : ''}` });
  const message = el('p', { class: 'message-cadenas', 'aria-live': 'polite' });
  const demande = el('button', { type: 'button', class: 'bouton-indice', hidden: '' }, `💡 ${D.indiceDemande}`);
  demande.addEventListener('click', () => { demande.hidden = true; aide?.(); });
  const dessiner = () => {
    cases.replaceChildren(...Array.from({ length: n }, (_, i) => el('span', { class: `case${saisie[i] ? ' pleine' : ''}${i === saisie.length ? ' curseur' : ''}`, 'aria-hidden': 'true' }, saisie[i] || '')));
    cases.setAttribute('aria-label', `${label} : ${saisie ? saisie.split('').join(' ') : 'vide'}, ${n} cases`);
  };
  const taper = (c) => {
    if (saisie.length >= n) return;
    saisie += c; message.replaceChildren(); message.className = 'message-cadenas'; dessiner();
    cases.children[saisie.length - 1].classList.add('neuve-noel'); // seule la case qu'on vient de remplir grossit
  };
  const effacer1 = () => { saisie = saisie.slice(0, -1); message.replaceChildren(); dessiner(); };
  const valider = () => {
    if (saisie.length < n) { message.className = 'message-cadenas'; message.textContent = `Remplissez les ${n} cases.`; return; }
    if (saisie === antwoord.toUpperCase()) {
      message.className = 'message-cadenas juste';
      message.replaceChildren(el('span', { class: 'signe', 'aria-hidden': 'true' }, '✓'), ' Bravo !');
      clavier.querySelectorAll('button').forEach((b) => { b.disabled = true; });
      demande.hidden = true;
      return ok();
    }
    rates++;
    message.className = 'message-cadenas faux';
    message.replaceChildren(el('span', { class: 'signe', 'aria-hidden': 'true' }, '✗'), ` ${D.fout}`);
    secouer(cases);
    if (aide && rates % 3 === 0) demande.hidden = false;
  };
  const touches = (chiffres ? '1234567890' : 'AZERTYUIOPQSDFGHJKLMWXCVBN').split('').map((c) => { // lettres : clavier AZERTY, 3 rangées
    const b = el('button', { type: 'button', class: 'touche' }, c);
    b.addEventListener('click', () => taper(c));
    return b;
  });
  const retour = el('button', { type: 'button', class: 'touche effacer', 'aria-label': 'Effacer' }, '⌫');
  retour.addEventListener('click', effacer1);
  const ok_ = el('button', { type: 'button', class: 'touche valider', 'aria-label': 'Valider' }, '✓');
  ok_.addEventListener('click', valider);
  const clavier = el('div', { class: `clavier ${chiffres ? 'chiffres' : 'lettres'}` }, ...touches, retour, ok_);
  dessiner();
  return el('div', { class: 'cadenas' }, cases, message, demande, clavier);
}

// ---------- Fenêtre par-dessus l'écran (bouton 🔑) ----------
export function fenetre(titre, ...contenu) {
  const fermer = el('button', { type: 'button', class: 'fermer', 'aria-label': 'Fermer' }, '✕');
  const boite = el('div', { class: 'fenetre', role: 'dialog', 'aria-modal': 'true', 'aria-label': titre }, fermer, el('h2', {}, titre), ...contenu);
  const fond = el('div', { class: 'voile' }, boite);
  const enlever = () => fond.remove();
  fermer.addEventListener('click', enlever);
  fond.addEventListener('click', (e) => { if (e.target === fond) enlever(); });
  document.body.append(fond);
  fermer.focus();
  return enlever;
}

// Champ de code à chiffres (sans réponse connue d'avance) : clavier maison, valider(code) renvoie vrai si accepté.
export function saisieCode({ longueur = 4, valider }) {
  let saisie = '';
  const cases = el('div', { class: 'cases', role: 'group', 'aria-live': 'polite' });
  const message = el('p', { class: 'message-cadenas', 'aria-live': 'polite' });
  const dessiner = () => {
    cases.replaceChildren(...Array.from({ length: longueur }, (_, i) => el('span', { class: `case${saisie[i] ? ' pleine' : ''}` }, saisie[i] ? '•' : '')));
    cases.setAttribute('aria-label', `${saisie.length} chiffres sur ${longueur}`);
  };
  const touches = '1234567890'.split('').map((c) => {
    const b = el('button', { type: 'button', class: 'touche' }, c);
    b.addEventListener('click', () => { if (saisie.length < longueur) { saisie += c; message.textContent = ''; dessiner(); } });
    return b;
  });
  const retour = el('button', { type: 'button', class: 'touche effacer', 'aria-label': 'Effacer' }, '⌫');
  retour.addEventListener('click', () => { saisie = saisie.slice(0, -1); dessiner(); });
  const ok = el('button', { type: 'button', class: 'touche valider', 'aria-label': 'Valider' }, '✓');
  ok.addEventListener('click', () => {
    if (valider(saisie)) return;
    message.className = 'message-cadenas faux';
    message.replaceChildren(el('span', { class: 'signe', 'aria-hidden': 'true' }, '✗'), ' Code inconnu.');
    saisie = ''; dessiner();
  });
  dessiner();
  return el('div', { class: 'cadenas' }, cases, message, el('div', { class: 'clavier chiffres' }, ...touches, retour, ok));
}
