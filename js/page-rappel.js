// Rappel au tableau (cahier 7.17) : page projetée en début de cours, sans tablettes ni cartes. L'enseignant coche
// les chapitres déjà vus ; les questions sont mélangées. Les élèves répondent à voix haute, à main levée ou avec
// le pouce ; l'enseignant touche « Montrer la réponse ». Rien n'est compté ni gardé (réglages dans l'adresse).
// Quatre sortes de questions, choisies pour une classe qui répond à l'oral :
//   choix      : une question de « Je m'entraîne » (même moteur que le jeu de l'oie), propositions A à D ;
//   dis        : « Dis-le ! » : un dessin, la classe dit le mot (se souvenir sans aide, le plus utile) ;
//   cache      : « Image cachée » : le dessin se découvre case par case (comme les jeux de devinette) ;
//   vraifaux   : « Oui ou non ? » : un dessin et un mot, pouce en haut ou en bas.
import { lireCatalogue, lireChapitre, chargerTexte, cheminChapitre, puiser, cheminSon, fichiersPresents } from './donnees.js?v=7265656f';
import { el, icone } from './outils.js?v=7265656f';
import { contenuJeux } from './jeux.js?v=7265656f';
import { question, disponibles, melanger, tirer, fete } from './exercices.js?v=7265656f';
import { planOie } from './jeu-oie.js?v=7265656f';
import { creerLecteur, arreter } from './audio.js?v=7265656f';
import { visuel } from './cartes.js?v=7265656f';
import { avatar, chargerAvatar } from './avatar.js?v=7265656f';

const ANNEES = { p3: 'P3', p4: 'P4', p5: 'P5', p6: 'P6', grammaire: 'Grammaire' };
const DANS = { nl: 'en néerlandais', en: 'en anglais' };
const LETTRES = 'ABCD';
const SORTES = { choix: ['grille', 'Choisis !'], dis: ['bulle', 'Dis-le !'], cache: ['oeil', 'Image cachée'], vraifaux: ['pouce', 'Oui ou non ?'] }; // jamais « faux » devant les enfants (cahier §8)
// Consignes des questions « choix », pour la classe qui regarde le tableau (et non l'élève qui touche l'écran).
const CONSIGNES = {
  'image-mot': ['image', 'Quel mot va avec l\'image ?'],
  'mot-image': ['image', 'Quelle image va avec le mot ?'],
  ecoute: ['haut-parleur', 'Écoute bien. Quelle est la réponse ?'],
  trous: ['crayon', 'Quel mot manque ?'],
  'fin-phrase': ['image', 'Quelle est la bonne fin ?'],
  'de-het': ['bulle', 'De ou het ?'],
};
const scene = document.getElementById('scene');
const corps = scene.parentElement;

// Les pictogrammes des questions sont ceux de la page de chapitre : rien n'est recopié ici.
const sprite = new DOMParser().parseFromString(await chargerTexte('chapitre.html'), 'text/html').querySelector('svg.sprite');
document.body.prepend(document.importNode(sprite, true));
const [{ chapitres }] = await Promise.all([chargerTexte('contenu/catalogue.txt').then(lireCatalogue), chargerAvatar()]);

const reglages = new URLSearchParams(location.search);
const coches = new Set((reglages.get('chapitres') || '').split(',').filter(Boolean));
let total = Number(reglages.get('total')) || 10;
// location.pathname : la balise <base> de la page ferait partir « ?… » de la racine du site.
const garder = () => history.replaceState(null, '', `${location.pathname}?${new URLSearchParams({ chapitres: [...coches].join(','), total })}`);

let plan = [];
let numero = 0;
let combien = 0;

const bouton = (ic, texte, agir, secondaire = false) => {
  const b = el('button', { type: 'button', class: `action${secondaire ? ' secondaire' : ''}` }, icone(ic), texte);
  b.addEventListener('click', () => agir(b));
  return b;
};
// Relance une petite animation CSS sur un élément (coupée si l'appareil demande moins d'animations).
const animer = (e, classe) => { e.classList.remove(classe); void e.offsetWidth; e.classList.add(classe); };

// ---------- Préparer les questions ----------

// Un chapitre prêt pour le moteur des questions, avec 4 propositions quand il y a assez de mots.
async function contexte(val, couleur) {
  const [langue, annee, chapitre] = val.split('/');
  const dossier = cheminChapitre(langue, annee, chapitre);
  const d = lireChapitre(await chargerTexte(`${dossier}chapitre.txt`), `${dossier}chapitre.txt`);
  await puiser(d, langue, annee);
  const [c, presents] = await Promise.all([contenuJeux(d, dossier, langue, annee), fichiersPresents([`${dossier}boss.png`])]);
  const visuels = c.mots.filter((m) => m.ind && m.ind.type !== 'francais');
  // sansSon : seul « Écoute » a un son ; enchainer : la question ne passe jamais seule à la suivante.
  return { ...c, titre: d.titre, couleur, boss: presents.has(`${dossier}boss.png`) ? `${dossier}boss.png` : '',
    visuels, images: visuels.filter((m) => m.ind.type === 'image'),
    n: 4, dispo: disponibles(c.mots, c.phrases, 4, c.annee === 'grammaire'), sansAvatar: true, sansSon: true, enchainer: [6e5, 6e5] };
}

// Les questions d'un chapitre : surtout des « choix », et des questions orales quand le chapitre a des dessins.
function questionsDu(ctx, nombre) {
  const possibles = [
    ...(planOie(ctx.dispo, 1).length ? ['choix', 'choix', 'choix'] : []),
    ...(ctx.visuels.length ? ['dis', 'dis'] : []),
    ...(ctx.images.length ? ['cache'] : []),
    ...(ctx.visuels.length >= 2 ? ['vraifaux'] : []),
  ];
  if (!possibles.length) return [];
  const sortes = tirer(possibles, nombre);
  const items = planOie(ctx.dispo, sortes.filter((s) => s === 'choix').length);
  const mots = { dis: tirer(ctx.visuels, nombre), cache: tirer(ctx.images, nombre), vraifaux: tirer(ctx.visuels, nombre) };
  return sortes.map((sorte) => (sorte === 'choix' ? { sorte, ctx, item: items.shift() } : { sorte, ctx, mot: mots[sorte].shift() }))
    .filter((q) => q.item || q.mot);
}

async function commencer(b) {
  const note = b.parentElement.nextElementSibling;
  if (!coches.size) { note.textContent = 'Cochez d\'abord au moins un chapitre, plus haut.'; return; }
  b.disabled = true;
  note.textContent = 'Préparation des questions…';
  const ordre = chapitres.map((c) => `${c.langue}/${c.annee}/${c.chapitre}`);
  const ctxs = (await Promise.all([...coches].map((c) => contexte(c, ordre.indexOf(c) % 5).catch(() => null)))).filter(Boolean);
  // Le même nombre de questions par chapitre coché (à une près), puis tout mélangé.
  const parts = ctxs.map((_, k) => Math.floor(total / ctxs.length) + (k < total % ctxs.length ? 1 : 0));
  plan = melanger(ctxs.flatMap((ctx, k) => questionsDu(ctx, parts[k])));
  if (!plan.length) { b.disabled = false; note.textContent = 'Ces chapitres n\'ont pas pu être chargés. Vérifiez la connexion à Internet.'; return; }
  combien = plan.length;
  numero = 0;
  suivante();
}

// ---------- Les quatre sortes de questions ----------
// Chacune rend { contenu, reveler(), plus() facultatif }.

const consigne = (ic, texte) => el('h2', { class: 'consigne' }, icone(ic), texte);
const grandDessin = (m, ctx) => el('div', { class: 'grand-dessin' }, visuel(m, m.ind, ctx.langue, true));
const leMot = (m, ctx) => el('span', { class: 'mot', lang: ctx.langue }, m.mot);
// Le mot et son son, montrés à la réponse ; le son part au toucher de l'enseignant (cahier §9).
function reponseMot(m, ctx) {
  const zone = el('p', { class: 'reponse-rappel', hidden: '' }, leMot(m, ctx));
  return { zone, montrer: () => {
    zone.hidden = false;
    animer(zone, 'apparait');
    if (!m.son) return;
    const lecteur = creerLecteur(cheminSon(m, ctx.dossier), { nom: m.mot });
    zone.append(lecteur);
    lecteur.jouer();
  } };
}

const RENDUS = {
  choix({ item, ctx }) {
    const zone = question(item, ctx, true, 1, 0, () => {});
    const c = CONSIGNES[item.variante];
    if (c) zone.querySelector('.consigne')?.replaceChildren(icone(c[0]), c[1]);
    const reponses = [...zone.querySelectorAll('.reponses > .reponse')];
    // Les propositions ne se touchent pas (la classe répond à voix haute) ; une lettre dans le coin de chacune.
    reponses.forEach((r, k) => { r.disabled = true; r.prepend(el('span', { class: 'lettre-rappel', 'aria-label': `Réponse ${LETTRES[k]}` }, LETTRES[k])); });
    return { contenu: zone, reveler() {
      const juste = reponses.find((r) => r.juste);
      juste.classList.add('juste');
      juste.prepend(el('span', { class: 'marque-ex' }, icone('coche')));
      animer(juste, 'eclat');
      for (const r of reponses) if (r !== juste) r.classList.add('efface');
    } };
  },

  dis({ mot, ctx }) {
    const r = reponseMot(mot, ctx);
    return { contenu: el('div', { class: 'question-rappel' }, consigne('bulle', `Comment dit-on ${DANS[ctx.langue]} ?`), grandDessin(mot, ctx), r.zone),
      reveler: r.montrer };
  },

  cache({ mot, ctx }) {
    const r = reponseMot(mot, ctx);
    const cases = Array.from({ length: 9 }, () => el('span', { class: 'case-cachee' }, icone('etoile')));
    const reste = melanger(cases);
    const enlever = () => { const c = reste.pop(); if (c) c.classList.add('partie'); return reste.length; };
    enlever(); // une case ouverte dès le début : il y a déjà quelque chose à deviner
    const dessin = el('div', { class: 'grand-dessin image-cachee' }, visuel(mot, mot.ind, ctx.langue, true), el('div', { class: 'cases-cachees', 'aria-hidden': 'true' }, ...cases));
    return { contenu: el('div', { class: 'question-rappel' }, consigne('oeil', 'Qu\'est-ce qui se cache ?'), dessin, r.zone),
      plus: enlever, reveler() { while (enlever()); r.montrer(); } };
  },

  vraifaux({ mot, ctx }) {
    const vrai = Math.random() < 0.5;
    const autres = ctx.visuels.filter((m) => m.mot !== mot.mot);
    const propose = vrai || !autres.length ? mot : autres[Math.floor(Math.random() * autres.length)];
    const estVrai = propose === mot;
    const verdict = el('p', { class: `verdict ${estVrai ? 'vrai' : 'faux'}`, hidden: '' }, icone(estVrai ? 'coche' : 'croix'),
      estVrai ? 'C\'est bien ça !' : 'Ce n\'est pas ça. C\'est : ', estVrai ? '' : leMot(mot, ctx));
    return { contenu: el('div', { class: 'question-rappel' }, consigne('pouce', 'Le mot va avec l\'image ? Lève ton pouce !'), grandDessin(mot, ctx),
      el('p', { class: 'mot-propose' }, leMot(propose, ctx)), verdict),
    reveler() {
      verdict.hidden = false;
      animer(verdict, 'apparait');
      if (!mot.son) return;
      const lecteur = creerLecteur(cheminSon(mot, ctx.dossier), { nom: mot.mot });
      verdict.append(lecteur);
      lecteur.jouer();
    } };
  },
};

// ---------- Affichage ----------

function suivante() {
  arreter();
  const q = plan.shift();
  if (!q) return fin();
  numero++;
  const { ctx } = q;
  const rendu = RENDUS[q.sorte](q);
  const [ic, nom] = SORTES[q.sorte];
  const points = el('ol', { class: 'points-rappel', 'aria-label': `Question ${numero} sur ${combien}` },
    ...Array.from({ length: combien }, (_, k) => el('li', { class: k < numero - 1 ? 'fait' : k === numero - 1 ? 'ici' : '' })));
  const mascotte = ctx.boss ? el('img', { class: 'mascotte', src: ctx.boss, alt: '' }) : '';
  const carte = el('section', { class: `carte-rappel couleur-${ctx.couleur}` },
    el('div', { class: 'haut-rappel' }, el('span', { class: 'sorte-rappel' }, icone(ic), nom), el('span', { class: 'chapitre-rappel' }, ctx.titre), mascotte),
    rendu.contenu);
  // L'avatar n'arrive qu'à la réponse (cahier 7.8), au bout de la rangée des boutons : la question ne bouge pas.
  const place = el('div', { class: 'place-avatar' });
  const boutons = el('div', { class: 'boutons-rappel' });
  const plus = rendu.plus && bouton('oeil', 'Un peu plus', (b) => { if (!rendu.plus()) b.disabled = true; }, true);
  const montrer = bouton('oeil', 'Montrer la réponse', () => {
    rendu.reveler();
    plus?.remove();
    place.append(avatar('explique'));
    montrer.replaceWith(plan.length ? bouton('droite', 'Question suivante', suivante) : bouton('etoile', 'Fin du rappel', suivante));
  });
  boutons.append(...[plus, montrer, bouton('croix', 'Arrêter', () => { plan = []; suivante(); }, true), place].filter(Boolean));
  corps.classList.add('en-question');
  scene.replaceChildren(points, carte, boutons);
  scene.querySelector('.action:not(.secondaire)')?.focus({ preventScroll: true });
}

function fin() {
  corps.classList.remove('en-question');
  const zone = el('div', { class: 'fin-rappel' }, avatar('bravo'), el('p', {}, icone('etoile'), 'Bravo à tous !'));
  scene.replaceChildren(zone, el('div', { class: 'boutons-rappel' },
    bouton('droite', 'Encore une fois', commencer), bouton('grille', 'Autres chapitres', reglagesScene, true)), el('p', { class: 'aide', role: 'status' }));
  fete(zone);
}

function reglagesScene() {
  corps.classList.remove('en-question');
  const groupes = {}; // langue → année → chapitres (cahier 7.17, v2.13)
  chapitres.forEach((c, k) => ((groupes[c.langue] ||= {})[c.annee] ||= []).push([c, k]));
  const cases = Object.entries(groupes).map(([langue, annees]) => el('section', { class: 'langue-rappel' },
    el('h2', {}, langue === 'nl' ? 'Néerlandais' : 'Anglais'),
    ...Object.entries(annees).sort(([a], [b]) => Object.keys(ANNEES).indexOf(a) - Object.keys(ANNEES).indexOf(b)).map(([annee, liste]) => el('fieldset', { class: 'choix-rappel' }, el('legend', {}, ANNEES[annee] || annee),
      el('div', { class: 'tuiles-rappel' }, ...liste.map(([c, k]) => {
        const val = `${c.langue}/${c.annee}/${c.chapitre}`;
        const cb = el('input', { type: 'checkbox', value: val, checked: coches.has(val) ? '' : null });
        cb.addEventListener('change', () => { if (cb.checked) coches.add(val); else coches.delete(val); garder(); });
        return el('label', { class: `tuile-rappel couleur-${k % 5}` }, cb, el('span', { class: /\S{14}/.test(c.titre) ? 'titre-long' : null }, c.titre));
      }))))));
  const nombre = el('fieldset', { class: 'choix-rappel' }, el('legend', {}, 'Nombre de questions'), el('div', { class: 'tuiles-rappel nombres' }, ...[5, 10, 15].map((n) => {
    const r = el('input', { type: 'radio', name: 'total', value: String(n), checked: n === total ? '' : null });
    r.addEventListener('change', () => { total = n; garder(); });
    return el('label', { class: 'tuile-rappel' }, r, el('span', {}, String(n)));
  })));
  scene.replaceChildren(
    el('p', { class: 'intro-rappel' }, icone('tableau'), 'Cochez les chapitres déjà vus. Les questions sont mélangées ; la classe répond à voix haute, à main levée ou avec le pouce.'),
    ...cases, nombre, el('div', { class: 'boutons-rappel' }, bouton('droite', 'Commencer', commencer)), el('p', { class: 'aide', role: 'status' }));
}

reglagesScene();
