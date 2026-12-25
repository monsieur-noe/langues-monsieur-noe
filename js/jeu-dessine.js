// Jeu « Lis et dessine » (cahier 7.9, décidé par l'enseignant le 2026-12-24) : l'enfant lit une phrase et la dessine à l'écran ;
// puis le site met son dessin à côté du sien, et l'enfant compare. Un jeu de lecture : jamais de son, même si la phrase en a un.
// Section [dessins] du chapitre. Rien n'est jugé, gardé ni envoyé : le dessin disparaît avec la page.
import { el, icone } from './outils.js?v=1c477f7f';
import { chargerTexte, COULEURS } from './donnees.js?v=1c477f7f';
import { arreter } from './audio.js?v=1c477f7f';
import { melanger, bilanEntraine, compteur } from './exercices.js?v=1c477f7f';
import { avatar } from './avatar.js?v=1c477f7f';
import { dessin } from './couleurs.js?v=1c477f7f';
import { dessinHorloge } from './horloge.js?v=1c477f7f';
import { dessinPersonne } from './personnage.js?v=1c477f7f';

const NOMBRE = 3; // dessins par partie : chacun prend deux ou trois minutes
const TAILLE = 600; // points de la feuille
const CRAYONS = [['noir', COULEURS.black], ['bleu', COULEURS.blue], ['rouge', COULEURS.red], ['vert', COULEURS.green], ['jaune', COULEURS.yellow], ['orange', COULEURS.orange],
  ['brun', COULEURS.brown], ['rose', COULEURS.pink], ['mauve', COULEURS.purple], ['gris', COULEURS.gray], ['couleur peau claire', '#f2c7a5'], ['couleur peau foncée', '#8e5636']];
const EPAISSEURS = [['Crayon fin', 8], ['Gros crayon', 30]];
const GOMME = 48;

// La feuille : chaque trait est gardé pour « Annuler », le temps du dessin.
function feuille(outil) {
  const c = el('canvas', { class: 'feuille', width: TAILLE, height: TAILLE, role: 'img', 'aria-label': 'Ta feuille de dessin' });
  const g = c.getContext('2d');
  const blanc = () => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, TAILLE, TAILLE); };
  let traits = [];
  let trait = null;
  let doigt = null; // un seul doigt dessine : la paume posée ne compte pas
  // Du point `k` au suivant ; un simple toucher fait un point (bouts ronds).
  function segment(t, k) {
    const [a, b] = [t.points[Math.max(0, k - 1)], t.points[k]];
    g.strokeStyle = t.couleur;
    g.lineWidth = t.largeur;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(...a);
    g.lineTo(b[0] + (k ? 0 : 0.01), b[1]);
    g.stroke();
  }
  function refaire() {
    blanc();
    for (const t of traits) if (t.points) t.points.forEach((_, k) => segment(t, k)); else blanc();
  }
  function ajouter(e) {
    const r = c.getBoundingClientRect();
    trait.points.push([((e.clientX - r.left) * TAILLE) / r.width, ((e.clientY - r.top) * TAILLE) / r.height]);
    segment(trait, trait.points.length - 1);
  }
  c.addEventListener('pointerdown', (e) => {
    if (doigt !== null || c.classList.contains('finie') || e.button) return;
    doigt = e.pointerId;
    try { c.setPointerCapture(doigt); } catch { /* doigt déjà levé */ }
    trait = { ...outil(), points: [] };
    traits.push(trait);
    ajouter(e);
  });
  c.addEventListener('pointermove', (e) => {
    if (e.pointerId !== doigt) return;
    for (const x of e.getCoalescedEvents?.() || []) ajouter(x); // les points intermédiaires : un trait rond, même rapide
    ajouter(e);
  });
  const lever = (e) => { if (e.pointerId === doigt) doigt = null; };
  c.addEventListener('pointerup', lever);
  c.addEventListener('pointercancel', lever);
  blanc();
  c.annuler = () => { traits.pop(); refaire(); };
  c.effacer = () => { if (!c.vide()) { traits.push({}); blanc(); } }; // « Annuler » rend le dessin effacé
  c.vide = () => !traits[traits.length - 1]?.points;
  return c;
}

// Le dessin du site : une image par morceau du modèle. Un fichier absent n'est pas montré (la page de contrôle le signale).
async function dessinDuSite(d, dossier) {
  const base = `${d.dossier || dossier}images/`;
  return (await Promise.all(d.modele.map(async (m) => {
    if (m.personne !== undefined) {
      const p = el('span', { class: 'modele-personne' });
      p.innerHTML = dessinPersonne(m.personne); // dessin du site, aucune donnée venue de l'extérieur
      return p;
    }
    if (m.horloge !== undefined) return dessinHorloge(m.horloge);
    if (!m.fond) return el('img', { class: 'image', src: base + m.image, alt: '' });
    try {
      const svg = dessin({ svg: await chargerTexte(base + m.image) }, m.fond);
      svg.setAttribute('class', 'image');
      return svg;
    } catch { return null; }
  }))).filter(Boolean);
}

function outils(page, etat) {
  const bouton = (nom, contenu, agir) => {
    const b = el('button', { type: 'button', class: 'outil', 'aria-label': nom, title: nom }, contenu);
    b.addEventListener('click', agir);
    return b;
  };
  const presser = (liste, choisi) => { for (const b of liste) b.setAttribute('aria-pressed', String(b === choisi)); };
  const pinceaux = []; // crayon fin, gros crayon, gomme : un seul à la fois
  const couleurs = CRAYONS.map(([nom, fond]) => {
    const b = bouton(`Crayon ${nom}`, el('span', { class: 'pastille-crayon' }), () => {
      etat.couleur = fond;
      presser(couleurs, b);
      if (etat.gomme) pinceaux[0].click(); // choisir une couleur repose la gomme
    });
    b.style.setProperty('--fond', fond);
    return b;
  });
  pinceaux.push(...EPAISSEURS.map(([nom, largeur]) => {
    const b = bouton(nom, el('span', { class: 'pointe' }), () => { etat.largeur = largeur; etat.gomme = false; presser(pinceaux, b); });
    b.style.setProperty('--pointe', `${largeur}px`);
    return b;
  }));
  pinceaux.push(bouton('Gomme', icone('gomme'), () => { etat.gomme = true; presser(pinceaux, pinceaux[2]); }));
  presser(couleurs, couleurs[0]);
  presser(pinceaux, pinceaux[0]);
  return el('div', { class: 'trousse' },
    el('div', { class: 'rang-outils' }, ...pinceaux, bouton('Annuler le dernier trait', icone('recul'), () => page.annuler()), bouton('Tout effacer', icone('corbeille'), () => page.effacer())),
    el('div', { class: 'rang-crayons' }, ...couleurs));
}

function manche(d, ctx, rang, total, suivante) {
  const etat = { couleur: CRAYONS[0][1], largeur: EPAISSEURS[0][1], gomme: false };
  const page = feuille(() => (etat.gomme ? { couleur: '#ffffff', largeur: GOMME } : { couleur: etat.couleur, largeur: etat.largeur }));
  const titre = el('h2', { class: 'consigne', tabindex: '-1' }, icone('crayon'), 'Lis la phrase, puis dessine.');
  const fini = el('button', { type: 'button', class: 'action' }, icone('coche'), 'J\'ai fini');
  const papier = el('p', { class: 'aide-papier' }, 'Tu peux aussi dessiner sur une feuille.');
  const table = el('div', { class: 'table-dessin' }, page, outils(page, etat));
  const zone = el('div', { class: 'exercice ex-dessine' },
    el('div', { class: 'tete-ex' }, titre, compteur(rang, total)),
    el('p', { class: 'phrase', lang: ctx.langue }, d.texte), table, fini, papier);
  zone.titre = titre;
  fini.addEventListener('click', async () => {
    fini.disabled = true;
    const site = await dessinDuSite(d, ctx.dossier);
    page.classList.add('finie');
    const surFeuille = page.vide(); // rien à l'écran : l'enfant a dessiné sur papier
    titre.replaceChildren(icone('oeil'), surFeuille ? 'Compare avec ta feuille.' : 'Compare les deux dessins.');
    const cadre = (nom, ...contenu) => el('figure', { class: 'cadre-dessin' }, el('figcaption', {}, nom), ...contenu);
    table.replaceWith(el('div', { class: 'cote-a-cote' },
      surFeuille ? '' : cadre('Ton dessin', page),
      cadre('Le modèle', el('div', { class: `dessin-site n${site.length}`, role: 'img', 'aria-label': d.francais }, ...site))));
    papier.replaceWith(el('p', { class: 'fr' }, d.francais), el('div', { class: 'message-ex' }, avatar('content'),
      el('p', { class: 'retour-ex' }, icone('loupe'), 'Vérifie chaque mot de la phrase.')));
    const suite = el('button', { type: 'button', class: 'action' }, rang === total ? 'Terminer' : 'Dessin suivant', icone('droite'));
    suite.addEventListener('click', suivante);
    fini.remove();
    zone.append(suite);
    titre.focus();
  });
  return zone;
}

// Les phrases pas encore dessinées passent d'abord, même après « Recommencer ».
let file = [];
function lancer(zone, contenu) {
  if (file.length < NOMBRE) file.push(...melanger(contenu.dessins.filter((d) => !file.includes(d))));
  const plan = file.splice(0, NOMBRE);
  let i = 0;
  function suivante() {
    arreter();
    if (i === plan.length) return bilanEntraine(zone, () => lancer(zone, contenu), 'bravo', el('p', {}, `Tu as fait ${plan.length} dessins !`));
    i += 1;
    const m = manche(plan[i - 1], contenu, i, plan.length, suivante);
    zone.replaceChildren(m);
    if (i > 1) { m.titre.focus({ preventScroll: true }); zone.scrollIntoView({ block: 'start' }); }
  }
  suivante();
}

export default {
  id: 'dessine',
  nom: 'Lis et dessine',
  icone: 'crayon',
  possible: (contenu) => contenu.dessins.length >= NOMBRE,
  lancer,
};
