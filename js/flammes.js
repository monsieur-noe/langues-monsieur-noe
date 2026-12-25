// Flammes de régularité (v1.88, demande de l'enseignant du 2026-11-18) : terminer « Je vérifie » ou un jeu allume
// la flamme du jour. Samedi et dimanche peuvent en allumer une, mais ne cassent jamais la série. Un jour de semaine
// manqué se rattrape jusqu'au jour de semaine suivant compris, en finissant deux chapitres différents le même jour.
// Vacances et jours fériés (contenu/vacances.txt) : comme le week-end (décision du 2026-11-21, faite le 2026-12-23).
// Seule mémoire du site (cahier §2 et §10) : gardée sur l'appareil, jamais envoyée. Navigateur qui refuse : rien ne s'affiche.
import { el, icone, parametre } from './outils.js?v=8008ed95';
import { fete } from './exercices.js?v=8008ed95'; // pluie d'étoiles des paliers
import { chargerTexte, lireVacances } from './donnees.js?v=8008ed95';
import { PIECES, RECOMPENSES, choixDe, lireHeros, garderHeros, dessinerHeros, dessinerDecor } from './heros.js?v=8008ed95'; // récompenses du héros (§7.12)

const CLE = 'flammes';
const JOURS = ['lu', 'ma', 'me', 'je', 've', 'sa', 'di'];

// Paliers (v1.89, choisis par l'enseignant le 2026-11-18) : la flamme change de couleur (classe CSS `p<n>`),
// une fête le jour où on l'atteint, un objectif à l'accueil. Après 365 jours, la flamme du soleil reste.
export const PALIERS = [
  { n: 1, fete: '', but: '' },
  { n: 3, fete: 'Ta flamme grandit !', but: 'une flamme plus grande' },
  { n: 5, fete: 'Une semaine d\'école !', but: 'la flamme rouge' },
  { n: 10, fete: 'La flamme bleue !', but: 'la flamme bleue' },
  { n: 20, fete: 'La flamme magique !', but: 'la flamme magique' },
  { n: 30, fete: 'La flamme d\'or !', but: 'la flamme d\'or' },
  { n: 50, fete: 'La flamme de jade !', but: 'la flamme de jade' },
  { n: 100, fete: 'La flamme légendaire !', but: 'la flamme légendaire' },
  { n: 200, fete: 'La flamme arc-en-ciel !', but: 'la flamme arc-en-ciel' },
  { n: 300, fete: 'La flamme étoilée !', but: 'la flamme étoilée' },
  { n: 365, fete: 'Un an de flammes !', but: 'la flamme du soleil' },
];
// filter().pop() plutôt que findLast : les vieilles tablettes Android ne le connaissent pas (Chrome avant la version 97).
export const palier = (n) => PALIERS.filter((p) => p.n <= Math.max(n, 1)).pop();
export const prochain = (n) => PALIERS.find((p) => p.n > n);
// Palier atteint en passant de `avant` à `apres` jours (un rattrapage peut en gagner deux d'un coup).
export const franchi = (avant, apres) => PALIERS.filter((p) => p.n > 1 && p.n > avant && p.n <= apres).pop() || null;

// Dates « 2026-11-18 » à l'heure locale : elles se comparent comme du texte.
export const jour = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const date = (j) => { const [a, m, d] = j.split('-').map(Number); return new Date(a, m - 1, d); };
export const decaler = (j, n) => { const d = date(j); d.setDate(d.getDate() + n); return jour(d); };

// Jours sans école : [premier, dernier] en texte. null : fichier pas lu (coupure) ; aucun jour n'est alors oublié (voir noter).
let conges = null;
export function poserVacances(liste) { conges = liste && liste.map((v) => [jour(v.du), jour(v.au)]); }
export async function chargerVacances() {
  try { poserVacances(lireVacances(await chargerTexte('contenu/vacances.txt')).vacances); } catch { poserVacances(null); }
}
const enVacances = (j) => (conges || []).some(([du, au]) => du <= j && j <= au);
const jourDeClasse = (j) => date(j).getDay() % 6 !== 0 && !enVacances(j); // dimanche 0, samedi 6
function prochainJourDeClasse(j) {
  let s = decaler(j, 1);
  while (!jourDeClasse(s)) s = decaler(s, 1);
  return s;
}

// Série vue le jour `auj` : flammes depuis la dernière cassure, jour manqué encore rattrapable, plus ancienne flamme comptée.
// Aujourd'hui pas encore allumé n'est pas un manque : la journée n'est pas finie.
export function serie(jours, auj) {
  const allumes = new Set(jours);
  const plusAncien = jours.reduce((a, b) => (a < b ? a : b), auj);
  let n = 0, avant = 0, aSauver = null, debut = auj;
  for (let j = allumes.has(auj) ? auj : decaler(auj, -1); j >= plusAncien; j = decaler(j, -1)) {
    if (allumes.has(j)) { n++; debut = j; if (aSauver) avant++; }
    else if (jourDeClasse(j)) {
      if (aSauver || auj > prochainJourDeClasse(j)) break; // deuxième manque, ou rattrapage trop tard
      aSauver = j;
    }
  }
  return { n, aSauver: avant ? aSauver : null, debut }; // rien à sauver s'il n'y avait pas de flamme avant le manque
}

// Un chapitre terminé aujourd'hui : nouvel état, et ce qui vient de se passer (flamme allumée, série sauvée).
export function noter(etat, auj, chapitre) {
  const avant = serie(etat.jours, auj);
  const chapitres = etat.date === auj ? [...new Set([...etat.chapitres, chapitre])] : [chapitre];
  const jours = new Set(etat.jours);
  const allumee = !jours.has(auj);
  jours.add(auj);
  const sauvee = !!avant.aSauver && chapitres.length >= 2;
  if (sauvee) jours.add(avant.aSauver);
  const apres = serie([...jours], auj);
  // Seule la série en cours est gardée : les jours d'avant une cassure ne servent plus. Le record, lui, reste (v1.89).
  const record = Math.max(etat.record || 0, apres.n);
  // « vacances: 1 » seulement si le fichier est lu : sinon, la réparation (voir reparer) n'a pas encore pu se faire.
  return { etat: { jours: [...jours].filter((j) => !conges || j >= apres.debut).sort(), date: auj, chapitres, record, vacances: conges || etat.vacances ? 1 : 0 }, allumee, sauvee, avant: avant.n, apres: apres.n };
}

// Séries cassées par les vacances de Noël 2026, avant que le site les connaisse (demande de l'enseignant du 2026-12-23).
// L'ancien code a effacé les jours d'avant la coupure ; il reste le record. Un carnet écrit par l'ancien code (sans
// « vacances: 1 ») qui commence entre le 21/12 et le 8/1 retrouve donc une série de la longueur du record, avant les vacances.
// shortcut: le record peut dépasser la série perdue (l'élève y gagne) ; à enlever après l'été 2027.
export function reparer(etat) {
  const debut = etat.jours.reduce((a, b) => (a < b ? a : b), '9999');
  if (etat.vacances || !conges || debut < '2026-12-21' || debut > '2027-01-08' || etat.record <= etat.jours.length) return etat;
  const rendus = [];
  for (let j = '2026-12-18'; rendus.length < etat.record; j = decaler(j, -1)) if (jourDeClasse(j)) rendus.unshift(j);
  return { ...etat, jours: [...rendus, ...etat.jours] };
}

// Lecture prudente : le carnet du navigateur peut être bloqué, vide ou abîmé.
function lire() {
  try {
    const e = JSON.parse(localStorage.getItem(CLE));
    const ok = (j) => typeof j === 'string' && /^\d{4}-\d\d-\d\d$/.test(j);
    if (e && Array.isArray(e.jours)) {
      return reparer({ vacances: e.vacances === 1, jours: e.jours.filter(ok), date: ok(e.date) ? e.date : '', chapitres: Array.isArray(e.chapitres) ? e.chapitres.filter((c) => typeof c === 'string') : [],
        record: Number.isInteger(e.record) && e.record > 0 ? e.record : 0 });
    }
    return { jours: [], date: '', chapitres: [], record: 0 };
  } catch {
    return null;
  }
}
function ecrire(e) {
  try { localStorage.setItem(CLE, JSON.stringify(e)); return true; } catch { return false; }
}

// Pour les récompenses du héros (§7.12) : record et série du moment ; null si le navigateur refuse la mémoire.
export function lireProgres(auj = jour()) {
  const e = lire();
  return e && { record: e.record, n: serie(e.jours, auj).n };
}

const jours = (n) => (n > 1 ? `${n} jours de suite` : `${n} jour`);

function flamme(classe = '') {
  const f = icone('flamme');
  f.setAttribute('class', `ic flamme ${classe}`);
  return f;
}

// Les 7 jours de la semaine en cours (lundi à dimanche) : allumé, à sauver, aujourd'hui.
function semaine(etat, auj, aSauver) {
  const lundi = decaler(auj, -((date(auj).getDay() + 6) % 7));
  return el('ol', { class: 'semaine-flammes', 'aria-hidden': 'true' }, ...JOURS.map((nom, k) => {
    const j = decaler(lundi, k);
    const etatJour = etat.jours.includes(j) ? 'allume' : j === aSauver ? 'a-sauver' : '';
    return el('li', { class: [etatJour, j === auj ? 'aujourdhui' : '', k > 4 ? 'week-end' : ''].join(' ').trim() },
      flamme(), el('span', {}, nom));
  }));
}

// Rattrapage expliqué à l'enfant (v1.90) : quel jour, comment, jusqu'à quand, où il en est ; « Comment faire ? » se déplie.
const NOMS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const nomDu = (j) => NOMS[date(j).getDay()];
// « lundi », ou « 4 janvier » quand les vacances séparent les deux jours de plus d'une semaine.
const loin = (a, b) => Math.abs(date(a) - date(b)) > 6.5 * 864e5;
const leJour = (j) => date(j).toLocaleDateString('fr-BE', { day: 'numeric', month: 'long' });
function sauvetage(aSauver, auj, faits) {
  const limite = prochainJourDeClasse(aSauver);
  const nom = loin(aSauver, auj) ? `le ${leJour(aSauver)}` : nomDu(aSauver);
  return el('div', { class: 'sauvetage' },
    el('p', {}, `${nom[0].toUpperCase()}${nom.slice(1)}, ta flamme s'est reposée.`),
    el('p', { class: 'progres' }, 'Sauve ta série : finis 2 chapitres différents.'),
    el('p', { class: 'consigne-flammes' }, el('span', {}, limite === auj ? 'Aujourd\'hui seulement' : loin(auj, limite) ? `Jusqu'au ${leJour(limite)}` : `Jusqu'à ${nomDu(limite)}`),
      el('span', { class: 'progres' }, `${Math.min(faits, 2)} chapitre sur 2`)),
    el('details', { class: 'comment-faire' },
      el('summary', {}, 'Comment faire ?'),
      el('ol', {}, el('li', {}, 'Choisis un chapitre.'), el('li', {}, 'Finis un jeu ou « Je vérifie ».'),
        el('li', {}, 'Recommence dans un autre chapitre.'))));
}

// Accueil : la série, la semaine et ce qu'il faut faire aujourd'hui. Rien si le navigateur refuse de garder les flammes.
export function encadreFlammes(auj = jour()) {
  const etat = lire();
  if (!etat) return null;
  const { n, aSauver } = serie(etat.jours, auj);
  const faits = etat.date === auj ? etat.chapitres.length : 0;
  const titre = n ? jours(n) : etat.jours.length ? 'Rallume ta flamme !' : 'Allume ta première flamme !';
  const consigne = etat.jours.includes(auj) ? 'Ta flamme du jour brille !'
    : n && enVacances(auj) ? 'C\'est congé : ta série est protégée !' : 'Finis un jeu ou « Je vérifie ».';
  const suivant = n && !aSauver && prochain(n); // pendant un rattrapage, on ne parle que du rattrapage
  const reste = suivant && suivant.n - n;
  // Replié (v1.91, demande de l'enseignant : trop long) : seul le nombre de jours se voit ; le reste au toucher.
  return el('details', { class: `flammes p${palier(n).n}` },
    el('summary', { class: 'titre-flammes' }, flamme(n ? '' : 'eteinte'), el('span', {}, titre),
      el('span', { class: 'ouvrir-flammes', 'aria-hidden': 'true' }, icone('droite'))),
    semaine(etat, auj, aSauver),
    aSauver ? sauvetage(aSauver, auj, faits) : el('p', { class: 'consigne-flammes' }, consigne),
    suivant ? el('p', { class: 'objectif-flammes' }, `Encore ${reste} jour${reste > 1 ? 's' : ''} pour ${suivant.but} !`) : '',
    etat.record > n ? el('p', { class: 'record-flammes' }, icone('etoile'), `Ton record : ${etat.record} jours`) : '');
}

// Récompense du héros (§7.12) gagnée quand le record passe un palier : le héros la porte aussitôt (l'élève peut
// l'enlever dans « Mon héros ») et le bilan la montre sur lui. Rien de plus n'est gardé : tout vient du record.
function recompense(avant, apres) {
  const gagnees = RECOMPENSES.filter((r) => avant < r.n && r.n <= apres);
  if (!gagnees.length) return '';
  const h = lireHeros();
  for (const r of gagnees) h[r.cle] = choixDe(r);
  if (h.grandi && !h.compagnon) h.compagnon = 1; // pour voir le compagnon qui a grandi, il en faut un
  garderHeros(h);
  const dessin = el('span', { class: 'heros-recompense', 'aria-hidden': 'true' });
  dessin.innerHTML = dessinerDecor(h) + dessinerHeros(h); // dessins du site, aucune donnée venue de l'extérieur
  // Coffre ouvert : un décor est nommé (« la forêt »), les autres gardent leur nom.
  const nom = (r) => (r.cle === 'decor' ? `le décor « ${PIECES.find((p) => p.cle === 'decor').choix[choixDe(r)].nom} »` : r.nom);
  const texte = el('div', {}, el('p', { class: 'titre-flammes' }, `Récompense : ${gagnees.map(nom).join(' et ')} !`),
    el('p', {}, 'Va voir « Mon héros » à l\'accueil.'));
  // Coffre surprise (idée acceptée le 2026-11-26) : la récompense reste cachée jusqu'à ce que l'élève touche le coffre.
  // Il tremble, le couvercle s'ouvre, une lumière jaillit, puis le héros paraît avec sa récompense et des étoiles.
  const coffre = el('button', { type: 'button', class: 'coffre' }, 'Touche le coffre !');
  coffre.insertAdjacentHTML('afterbegin', COFFRE); // dessin du site
  const lumiere = el('span', { class: 'lumiere-coffre', 'aria-hidden': 'true' });
  const boite = el('div', { class: 'recompense-bilan ferme' }, el('span', { class: 'place-coffre' }, lumiere, coffre),
    el('p', { class: 'titre-flammes' }, 'Une récompense t\'attend !'));
  coffre.addEventListener('click', () => {
    const montrer = () => {
      boite.classList.remove('ferme');
      boite.replaceChildren(dessin, texte);
      if (calme()) return;
      dessin.animate([{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(1.15)', opacity: 1, offset: 0.6 }, { transform: 'none' }], { duration: 550, easing: 'ease-out' });
      texte.animate([{ opacity: 0, transform: 'translateY(.5rem)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: 250, fill: 'backwards' });
      dessin.querySelector('.compagnon')?.animate([{ transform: 'none' }, { transform: 'translateY(-18px)' }, { transform: 'none' }], { duration: 450, delay: 550 });
      fete(boite.closest('.bilan') || boite);
    };
    if (calme()) return montrer();
    coffre.disabled = true;
    coffre.querySelector('svg').animate([{ transform: 'none' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }, { transform: 'rotate(-5deg)' },
      { transform: 'rotate(5deg)' }, { transform: 'none' }], { duration: 500 });
    coffre.querySelector('.couvercle').animate([{ transform: 'none' }, { transform: 'translateY(-10px) rotate(-30deg)' }],
      { duration: 300, delay: 500, easing: 'ease-out', fill: 'forwards' });
    lumiere.animate([{ opacity: 0, transform: 'translate(-50%, -50%) scale(.3)' }, { opacity: 1, transform: 'translate(-50%, -50%) scale(1.3)', offset: 0.5 },
      { opacity: 0, transform: 'translate(-50%, -50%) scale(2)' }], { duration: 600, delay: 600 });
    setTimeout(montrer, 950);
  });
  return boite;
}
const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// Coffre au trésor : bois, bandes dorées, serrure ; le couvercle (`couvercle`) s'ouvre.
const COFFRE = '<svg viewBox="0 0 100 90" aria-hidden="true" focusable="false"><g stroke="#1b1b1f" stroke-width="3" stroke-linejoin="round">'
  + '<rect x="10" y="40" width="80" height="44" rx="6" fill="#a0612b"/><path d="M14 78 H86" stroke="#7a4a20" stroke-width="2"/>'
  + '<rect x="10" y="56" width="80" height="8" fill="#F2B12E"/><rect x="44" y="50" width="12" height="18" rx="3" fill="#F2B12E"/><circle cx="50" cy="58" r="2" fill="#1b1b1f"/>'
  + '<g class="couvercle"><path d="M10 42 V30 Q10 12 50 12 Q90 12 90 30 V42Z" fill="#b8733a"/><rect x="10" y="34" width="80" height="8" fill="#F2B12E"/>'
  + '<path d="M22 22 Q36 16 50 16" fill="none" stroke="#e0a066" stroke-width="3"/></g></g></svg>';

// Fin de « Je vérifie » ou d'un jeu : la flamme du jour s'allume (animation) ; encadré à placer dans le bilan.
// `chapitre` : ce qui compte pour le rattrapage (« Mes mots à revoir » passe le sien, §7.19).
export function allumerFlamme(auj = jour(), chapitre = parametre('chapitre') && [parametre('langue'), parametre('annee'), parametre('chapitre')].join('/')) {
  const etat = lire();
  if (!etat || !chapitre) return '';
  const { etat: neuf, allumee, sauvee, avant, apres: n } = noter(etat, auj, chapitre);
  if (!ecrire(neuf)) return '';
  const { aSauver } = serie(neuf.jours, auj);
  // Flamme déjà allumée aujourd'hui, rien de neuf : pas d'encadré dans le bilan, l'accueil la montre (demande du 2026-11-26).
  // Sauf si le record vient de monter (série rendue par reparer) : la récompense du héros se montre une seule fois, ici.
  if (!allumee && !sauvee && !aSauver && neuf.record <= etat.record) return '';
  const atteint = franchi(avant, n); // palier du jour : son nom en titre, et la pluie d'étoiles
  const titre = atteint ? atteint.fete : sauvee ? 'Ta série est sauvée !' : allumee ? 'Ta flamme du jour brille !' : 'Ta flamme brille déjà aujourd\'hui.';
  // Rattrapage en cours : un bouton ramène à la liste des chapitres de l'année, pour en choisir un autre (v1.90).
  const autre = el('a', { class: 'action secondaire', href: `index.html?langue=${parametre('langue')}&annee=${parametre('annee')}` },
    'Choisir un autre chapitre', icone('droite'));
  const encore = aSauver ? el('p', { class: 'progres' }, 'Encore 1 autre chapitre pour sauver ta série !') : '';
  // « Nouveau record ! » seulement quand on dépasse le record d'une série d'avant (sinon, ce serait tous les jours).
  const record = n > (etat.record || 0) && (etat.record || 0) > avant && !atteint ? el('p', { class: 'progres' }, 'Nouveau record !') : '';
  const encadre = el('div', { class: `flamme-bilan p${palier(n).n}${allumee || sauvee ? ' fete-flamme' : ''}`, role: 'status' },
    el('span', { class: 'foyer', 'aria-hidden': 'true' }, flamme(), ...[1, 2, 3, 4, 5].map(() => el('i', { class: 'etincelle' }))),
    el('div', {}, el('p', { class: 'titre-flammes' }, titre), el('p', {}, jours(n)), record, encore), aSauver ? autre : '',
    recompense(etat.record || 0, neuf.record));
  if (atteint) {
    // La pluie tombe dans le bilan (encadré pas encore à l'écran : on attend qu'il y soit). Un an : deux pluies.
    setTimeout(() => {
      const zone = encadre.closest('.bilan') || encadre;
      fete(zone);
      if (atteint.n === 365) setTimeout(() => fete(zone), 900);
    }, 1200);
  }
  return encadre;
}
