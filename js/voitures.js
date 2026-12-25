// « Les voitures » (cahier 7.4, v1.98, demande de l'enseignant du 2026-11-26) : l'évaluation de Kleuren et Colours à l'écran.
// Le site dit « Auto nummer 3 is rood. » en collant des sons existants (section [voitures] : auto-nummer, is, 1 à 10 ;
// la couleur vient de [mots]). L'élève touche la voiture 3, puis la couleur ; la voiture se colorie et le reste,
// comme sur la feuille. Dans « Je m'entraîne » (seconde chance) et « Je vérifie » (un essai, étoiles).
import { el, muet } from './outils.js?v=8008ed95';
import { creerLecteur } from './audio.js?v=8008ed95';
import { chargerTexte, cheminSon } from './donnees.js?v=8008ed95';
import { visuel } from './cartes.js?v=8008ed95';
import { melanger, tirer, serieARepasser, bilanEntraine, bilanVerifie } from './exercices.js?v=8008ed95';
import { dessin } from './couleurs.js?v=8008ed95';
import { questionDeuxEtapes } from './deux-etapes.js?v=8008ed95';

const NUMEROS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

// Chaque voiture une fois ; des couleurs toutes différentes tant que le chapitre en a assez (11 pour 10 voitures).
export function planVoitures(couleurs) {
  const teintes = tirer(couleurs, NUMEROS.length);
  return melanger(NUMEROS).map((numero, k) => ({ numero, couleur: teintes[k] }));
}

// Il faut les 10 nombres de [voitures], le dessin images/auto.svg repeignable et 3 couleurs ; sinon, pas d'exercice.
// « auto-nummer » et « is » sont facultatifs : sans leur son, le site dit seulement le nombre et la couleur.
export async function preparerVoitures(donnees, mots, presents, dossier) {
  const textes = new Map(donnees.voitures.map((x) => [x.id, x.texte]));
  const couleurs = mots.filter((m) => m.ind.type === 'couleur');
  if (!NUMEROS.every((n) => textes.has(n)) || couleurs.length < 3) return null;
  let svg = '';
  try {
    svg = await chargerTexte(`${dossier}images/auto.svg`);
  } catch {
    return null; // dessin absent : la page de contrôle reste l'outil de l'enseignant
  }
  if (!svg.includes('class="teinte"')) return null;
  const son = (id) => (presents.has(cheminSon({ id }, dossier)) ? cheminSon({ id }, dossier) : '');
  return { textes, couleurs, svg, son };
}

// La voiture, coloriée, ou gris très pâle tant qu'elle ne l'est pas (pour la distinguer d'une voiture « wit »),
// recadrée sur la carrosserie.
function voiture(ctx, fond) {
  const svg = dessin({ svg: ctx.svg }, fond || '#e8ecf1');
  svg.setAttribute('viewBox', '40 180 520 310');
  svg.setAttribute('class', 'dessin-voiture');
  svg.setAttribute('aria-hidden', 'true'); // le numéro écrit suffit
  return svg;
}

// « Auto nummer drie is rood. » (sans « auto-nummer » ou « is » dans [voitures] : ces mots manquent aussi à l'écrit).
const phraseDe = (q, textes) => [textes.get('auto-nummer'), textes.get(q.numero), textes.get('is'), `${q.couleur.mot}.`].filter(Boolean).join(' ');

function question(q, ctx, verifie, rang, total, fin) {
  const { langue } = ctx;
  delete ctx.peint[q.numero]; // une question qui repasse : la voiture redevient blanche
  const sons = muet ? [] : [ctx.son('auto-nummer'), ctx.son(q.numero), ctx.son('is'), q.couleur.son ? cheminSon(q.couleur, ctx.dossier) : ''].filter(Boolean);
  const lecteur = sons.length ? creerLecteur(sons, { nom: 'la phrase à écouter' }) : null; // le nom ne donne pas la réponse
  const autos = NUMEROS.map((numero) => {
    const b = el('button', { type: 'button', class: 'reponse auto', 'aria-label': `Voiture ${numero}` },
      el('span', { class: 'numero-auto' }, numero), voiture(ctx, ctx.peint[numero]));
    b.juste = numero === q.numero;
    return b;
  });
  const teintes = ctx.couleurs.map((c) => {
    const b = el('button', { type: 'button', class: 'reponse teinte-choix' }, visuel(c, c.ind, langue));
    b.juste = c === q.couleur;
    return b;
  });
  return questionDeuxEtapes({
    classe: 'ex-voitures', langue, lecteur, phrase: phraseDe(q, ctx.textes), premiers: autos, seconds: teintes,
    consigne: lecteur ? ['haut-parleur', 'Écoute, puis touche la voiture et sa couleur.'] : ['voiture', 'Lis, puis touche la voiture et sa couleur.'],
    corps: [el('div', { class: 'grille-autos' }, ...autos), el('div', { class: 'teintes' }, ...teintes)],
    fini: () => {
      ctx.peint[q.numero] = q.couleur.ind.fond;
      autos.find((b) => b.juste).querySelector('svg.dessin-voiture').replaceWith(voiture(ctx, q.couleur.ind.fond));
    },
  }, verifie, rang, total, fin);
}

// 10 phrases, les ratées repassent ; puis le bilan de la rubrique (étoiles et mot secret dans « Je vérifie »).
export function lancerVoitures(zone, ctx, verifie) {
  ctx.peint = {}; // numéro -> couleur : la feuille se colorie au fil de la série
  const plan = planVoitures(ctx.couleurs);
  const relancer = () => lancerVoitures(zone, ctx, verifie);
  serieARepasser(zone, plan, (q, rang, total, fin) => question(q, ctx, verifie, rang, total, fin), (ratees) => (verifie
    // À revoir : la phrase entière, avec sa couleur.
    ? bilanVerifie(zone, plan.length, ratees.map((q) => ({ mot: phraseDe(q, ctx.textes), ind: q.couleur.ind })), ctx, relancer)
    : bilanEntraine(zone, relancer)));
}
