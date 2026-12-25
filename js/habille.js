// « Habille le personnage » (cahier 7.4, accepté par l'enseignant le 2026-12-24) : l'élève écoute une phrase du chapitre
// (« Hij draagt een rode trui. »), touche le vêtement, puis la couleur ; le personnage le porte.
// Section [habille] : phrase | vêtement | couleur | personne. Les phrases d'une même personne se suivent : on l'habille peu à peu.
import { el, muet } from './outils.js?v=1c477f7f';
import { creerLecteur } from './audio.js?v=1c477f7f';
import { chargerTexte, cheminSon } from './donnees.js?v=1c477f7f';
import { visuel } from './cartes.js?v=1c477f7f';
import { melanger, propositions, serieARepasser, bilanEntraine } from './exercices.js?v=1c477f7f';
import { questionDeuxEtapes } from './deux-etapes.js?v=1c477f7f';
import { dessin } from './couleurs.js?v=1c477f7f';
import { habit, dessinPersonne } from './personnage.js?v=1c477f7f';

const VETEMENTS = 6;
const COULEURS = 4; // une seule rangée sur téléphone
// Tenue de départ, très pâle : rien n'est encore choisi.
const DEPART = { haut: 'tshirt', couleur: '#eef0f3', bas: 'short', couleurBas: '#dde1e7', couleurChaussures: '#c5cbd5' };
const NOMS = { red: 'rouge', orange: 'orange', pink: 'rose', yellow: 'jaune', black: 'noir', green: 'vert', purple: 'mauve', blue: 'bleu', white: 'blanc', gray: 'gris', brown: 'brun' };

// Les lignes utilisables (phrase connue, vêtement que le personnage sait porter, dessin lisible) ; null s'il y a trop peu de vêtements.
export async function preparerHabille(donnees, phrases, dossier) {
  const lignes = donnees.habille.map((h) => ({ ...h, phrase: phrases.find((p) => p.id === h.id) })).filter((h) => h.phrase && habit(h.vetement));
  const svgs = new Map();
  await Promise.all([...new Set(lignes.map((h) => h.vetement))].map(async (v) => {
    try { svgs.set(v, await chargerTexte(`${dossier}images/${v}.svg`)); } catch { /* dessin absent : la page de contrôle le dit */ }
  }));
  const plan = lignes.filter((h) => svgs.has(h.vetement));
  return svgs.size >= 3 && new Set(plan.map((h) => h.couleur)).size >= 3 ? { plan, svgs } : null;
}

function question(q, ctx, rang, total, fin) {
  const { langue, dossier, plan, svgs, tenues } = ctx;
  const lecteur = q.phrase.son && !muet ? creerLecteur(cheminSon(q.phrase, dossier), { nom: 'la phrase à écouter' }) : null; // le nom ne donne pas la réponse
  const mannequin = el('div', { class: 'mannequin', role: 'img', 'aria-label': 'le personnage à habiller' });
  const montrer = () => { mannequin.innerHTML = dessinPersonne(q.personne, { ...DEPART, ...tenues.get(q.personne) }); }; // dessin du site
  montrer();
  const premiers = propositions(q.vetement, [...svgs.keys()], VETEMENTS).map((v, k) => {
    const image = dessin({ svg: svgs.get(v) }, '#e8ecf1');
    image.setAttribute('aria-hidden', 'true');
    const b = el('button', { type: 'button', class: 'reponse vetement', 'aria-label': `Vêtement ${k + 1}` }, image);
    b.juste = v === q.vetement;
    return b;
  });
  const seconds = propositions(q.couleur, [...new Set(plan.map((h) => h.couleur))], COULEURS).map((c) => {
    const b = el('button', { type: 'button', class: 'reponse teinte-choix' }, visuel({ mot: NOMS[c] || c }, { type: 'couleur', fond: plan.find((h) => h.couleur === c).fond }, 'fr'));
    b.juste = c === q.couleur;
    return b;
  });
  return questionDeuxEtapes({
    classe: 'ex-habille', langue, lecteur, phrase: q.phrase.phrase, premiers, seconds,
    consigne: lecteur ? ['haut-parleur', 'Écoute, puis touche le vêtement et sa couleur.'] : ['cintre', 'Lis, puis touche le vêtement et sa couleur.'],
    corps: [el('div', { class: 'cabine' }, mannequin, el('div', { class: 'vetements' }, ...premiers)), el('div', { class: 'teintes' }, ...seconds)],
    fini: () => { tenues.set(q.personne, { ...tenues.get(q.personne), ...habit(q.vetement)(q.fond) }); montrer(); },
  }, false, rang, total, fin);
}

// Les personnes, puis les phrases de chacune, dans un ordre différent à chaque partie ; les ratées repassent.
export function lancerHabille(zone, ctx) {
  ctx.tenues = new Map(); // personne -> ce qu'elle porte déjà
  const plan = melanger([...new Set(ctx.plan.map((h) => h.personne))]).flatMap((p) => melanger(ctx.plan.filter((h) => h.personne === p)));
  serieARepasser(zone, plan, (q, rang, total, fin) => question(q, ctx, rang, total, fin),
    () => bilanEntraine(zone, () => lancerHabille(zone, ctx)));
}
