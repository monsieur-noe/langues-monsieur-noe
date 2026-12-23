// Page « Mes mots à revoir » (cahier 7.19) : 10 questions prises dans les chapitres déjà travaillés de l'année,
// en commençant par les mots ratés les jours d'avant. Adresse : revision.html?langue=nl&annee=p3
import { lireCatalogue, lireChapitre, chargerTexte, puiser } from './donnees.js?v=6eb07def';
import { parametre, el, icone, encadreErreurs } from './outils.js?v=6eb07def';
import { contenuJeux } from './jeux.js?v=6eb07def';
import { question, disponibles, serieARepasser, bilanEntraine } from './exercices.js?v=6eb07def';
import { chargerAvatar } from './avatar.js?v=6eb07def';
import { chargerVacances, allumerFlamme, jour } from './flammes.js?v=6eb07def';
import { habiller } from './saisons.js?v=6eb07def';
import { lireCarnet, chapitresALire, planRevision, noterQuestion, oublierRetires, existants } from './a-revoir.js?v=6eb07def';

const langue = parametre('langue');
const annee = parametre('annee');
const prefixe = `${langue}/${annee}/`;
const accueil = `index.html?langue=${langue}&annee=${annee}`;
const zone = el('div', { class: 'zone-exercice' });
const contextes = new Map(); // chapitre -> contexte déjà prêt (« Recommencer » ne relit pas le même)
let catalogue = [];

async function contexte(chapitre) {
  if (!contextes.has(chapitre)) {
    const dossier = `contenu/${chapitre}/`;
    const d = lireChapitre(await chargerTexte(`${dossier}chapitre.txt`), `${dossier}chapitre.txt`);
    oublierRetires(chapitre, new Set([...d.mots, ...d.phrases].map((x) => x.id)));
    await puiser(d, langue, annee);
    const c = await contenuJeux(d, dossier, langue, annee);
    contextes.set(chapitre, { ...c, dispo: disponibles(c.mots, c.phrases, c.n, annee === 'grammaire') });
  }
  return contextes.get(chapitre);
}

const signaler = (e) => document.getElementById('message').replaceChildren(encadreErreurs([{ message: e.message }], 'Tes mots ne s\'affichent pas.'));
const retour = () => el('a', { class: 'action', href: accueil }, icone('gauche'), 'Retour aux chapitres');

async function lancer() {
  const auj = jour();
  const chapitres = chapitresALire(existants(lireCarnet(), catalogue), auj, prefixe);
  const ctxs = (await Promise.all(chapitres.map((c) => contexte(c).catch(() => null)))).filter(Boolean); // coupure : les autres servent
  if (chapitres.length && !ctxs.length) throw new Error('Vérifie la connexion internet, puis recharge la page.');
  const plan = planRevision(ctxs, lireCarnet(), auj, prefixe);
  if (!plan.length) {
    zone.replaceChildren(el('div', { class: 'bilan' }, el('h2', {}, 'Rien à revoir pour l\'instant !'),
      el('p', {}, 'Fais d\'abord « Je vérifie » dans un chapitre.'), retour()));
    return;
  }
  const comptees = new Set(); // une question ratée qui repasse ne compte pas une seconde fois
  serieARepasser(zone, plan, (q, rang, total, fin) => question(q, q.ctx, false, rang, total, (premierCoup, juste) => {
    if (!comptees.has(q)) noterQuestion(q, q.ctx.dossier, premierCoup, true);
    comptees.add(q);
    fin(premierCoup, juste);
  }), (ratees) => {
    const n = ratees.length;
    bilanEntraine(zone, () => lancer().catch(signaler), 'bravo',
      el('p', {}, n ? `${n} mot${n > 1 ? 's' : ''} à revoir demain.` : 'Tout juste du premier coup !'),
      allumerFlamme(auj, `${prefixe}revision`), retour());
  });
}

async function demarrer() {
  document.getElementById('retour').href = accueil;
  if (!langue || !annee) {
    document.getElementById('message').append(encadreErreurs([{ message: 'L\'adresse de cette page est incomplète. Retourne à l\'accueil pour choisir ton année.' }], 'Page introuvable.'));
    return;
  }
  // Les pictogrammes sont ceux de la page de chapitre : rien n'est recopié ici.
  const [page, liste] = await Promise.all([chargerTexte('chapitre.html'), chargerTexte('contenu/catalogue.txt'), chargerAvatar(), chargerVacances()]);
  catalogue = lireCatalogue(liste).chapitres;
  document.body.prepend(document.importNode(new DOMParser().parseFromString(page, 'text/html').querySelector('svg.sprite'), true));
  await lancer();
  document.getElementById('rubrique').append(zone);
  document.getElementById('contenu').hidden = false;
}

habiller({ annonce: false }); // saisons et fêtes (7.14) : teinte et frise, sans message
demarrer().catch(signaler);
