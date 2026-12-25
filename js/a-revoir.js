// « Mes mots à revoir » (cahier 7.19, accord de l'enseignant du 2026-12-23) : le carnet des mots ratés.
// Gardé sur l'appareil seulement (cahier §2 règle 5), jamais envoyé. Navigateur qui refuse : pas de carnet, sans message.
// Un mot raté dans « Je m'entraîne » ou « Je vérifie » revient le lendemain, puis 3 et 7 jours plus tard s'il est
// réussi ; trois réussites et il sort du carnet. Raté : il repart du début.
import { jour, decaler } from './flammes.js?v=1c477f7f';
import { melanger, variantesPossibles } from './exercices.js?v=1c477f7f';

const CLE = 'a-revoir';
const DELAIS = [1, 3, 7];
export const CHAPITRES_MAX = 4; // chapitres lus par révision : chacun demande une centaine de fichiers

// « contenu/nl/p3/kleuren/ » + « rood » -> « nl/p3/kleuren/rood » (chapitre d'origine pour un chapitre de révision).
export const cleMot = (x, dossier) => `${(x.dossier || dossier).replace(/^contenu\//, '')}${x.id}`;
export const chapitreDe = (cle) => cle.slice(0, cle.lastIndexOf('/'));

// Nouveau carnet après une réponse. mots : { clé: [réussites, jour où il revient, 1 si c'est « de ou het »] } ; vus : chapitres travaillés.
export function noter(etat, auj, cle, reussi, { deHet = false, revision = false } = {}) {
  const chapitre = chapitreDe(cle);
  const mots = { ...etat.mots };
  const vus = etat.vus.includes(chapitre) ? etat.vus : [...etat.vus, chapitre];
  if (!reussi) mots[cle] = [0, decaler(auj, DELAIS[0]), deHet ? 1 : 0];
  else if (revision && mots[cle] && mots[cle][1] <= auj) {
    const n = mots[cle][0] + 1;
    if (n < DELAIS.length) mots[cle] = [n, decaler(auj, DELAIS[n]), mots[cle][2]];
    else delete mots[cle];
  }
  return { mots, vus };
}

// Mots qui reviennent aujourd'hui dans cette année (« nl/p3/ »), les plus anciens d'abord.
export const dus = (etat, auj, annee) => Object.keys(etat.mots).filter((c) => c.startsWith(annee) && etat.mots[c][1] <= auj)
  .sort((a, b) => (etat.mots[a][1] < etat.mots[b][1] ? -1 : 1));

// Chapitres à lire : ceux des mots qui reviennent, complétés par d'autres déjà travaillés, tirés au hasard.
export function chapitresALire(etat, auj, annee) {
  const avec = [...new Set(dus(etat, auj, annee).map(chapitreDe))];
  const autres = melanger(etat.vus.filter((c) => c.startsWith(annee) && !avec.includes(c)));
  return [...avec, ...autres].slice(0, CHAPITRES_MAX);
}

// 10 questions : les mots qui reviennent, puis d'autres mots des mêmes chapitres, à parts égales ; le tout mélangé.
// `ctxs` : un contexte d'exercice par chapitre (`dispo`, `dossier`…) ; chaque question garde le sien.
export function planRevision(ctxs, etat, auj, annee, nombre = 10) {
  const unites = ctxs.flatMap((ctx) => [...variantesPossibles(ctx.dispo)].map(([cible, variantes]) => ({ ctx, cible, variantes, cle: cleMot(cible, ctx.dossier), chapitre: ctx.dossier })));
  const attendus = dus(etat, auj, annee).map((c) => unites.find((u) => u.cle === c)).filter(Boolean).slice(0, nombre);
  const autres = melanger(unites.filter((u) => !attendus.includes(u))).slice(0, nombre - attendus.length);
  const usage = {};
  return melanger([...attendus, ...autres]).map((u) => {
    // La variante la moins utilisée ; « de ou het » seulement si c'est l'article qui a été raté (ou s'il n'y a rien d'autre).
    const autresQue = u.variantes.filter((v) => v !== 'de-het');
    const choix = (etat.mots[u.cle]?.[2] && u.variantes.includes('de-het')) || !autresQue.length ? ['de-het'] : autresQue;
    const variante = melanger(choix).reduce((a, b) => ((usage[b] || 0) < (usage[a] || 0) ? b : a));
    usage[variante] = (usage[variante] || 0) + 1;
    return { variante, cible: u.cible, ctx: u.ctx };
  });
}

// ---------- Mémoire de l'appareil ----------

export function lireCarnet() {
  try {
    const e = JSON.parse(localStorage.getItem(CLE)) || {};
    const bon = (v) => Array.isArray(v) && Number.isInteger(v[0]) && /^\d{4}-\d\d-\d\d$/.test(v[1]);
    return { mots: Object.fromEntries(Object.entries(e.mots || {}).filter(([, v]) => bon(v))),
      vus: Array.isArray(e.vus) ? e.vus.filter((c) => typeof c === 'string') : [] };
  } catch {
    return { mots: {}, vus: [] }; // bloqué, vide ou abîmé
  }
}
function garder(etat) {
  try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch { /* le navigateur refuse : rien n'est gardé */ }
}

// Après une question de « Je m'entraîne », « Je vérifie » ou « Mes mots à revoir » (les exercices à part n'y entrent pas).
export function noterQuestion(q, dossier, reussi, revision = false) {
  if (!['image-mot', 'mot-image', 'ecoute', 'trous', 'de-het'].includes(q.variante)) return;
  garder(noter(lireCarnet(), jour(), cleMot(q.cible, dossier), reussi, { deHet: q.variante === 'de-het', revision }));
}

// Mots retirés d'un chapitre par l'enseignant : ils sortent du carnet. `ids` : les identifiants du chapitre aujourd'hui.
export function oublierRetires(chapitre, ids) {
  const etat = lireCarnet();
  const partis = Object.keys(etat.mots).filter((c) => chapitreDe(c) === chapitre && !ids.has(c.slice(chapitre.length + 1)));
  if (!partis.length) return;
  for (const c of partis) delete etat.mots[c];
  garder(etat);
}

// Le carnet sans les chapitres absents du catalogue (`chapitres`) : renommés ou retirés, leurs mots reviendraient sans fin.
export function existants(etat, chapitres) {
  const la = new Set(chapitres.map((c) => `${c.langue}/${c.annee}/${c.chapitre}`));
  return { mots: Object.fromEntries(Object.entries(etat.mots).filter(([c]) => la.has(chapitreDe(c)))), vus: etat.vus.filter((c) => la.has(c)) };
}

// Accueil, liste des chapitres : combien de mots reviennent, ou null s'il n'y a encore rien à réviser
// (aucun mot qui revient et moins de deux chapitres travaillés).
export function aRevoirIci(langue, annee, chapitres, auj = jour()) {
  const etat = existants(lireCarnet(), chapitres);
  const prefixe = `${langue}/${annee}/`;
  const nombre = dus(etat, auj, prefixe).length;
  return nombre || etat.vus.filter((c) => c.startsWith(prefixe)).length >= 2 ? nombre : null;
}
