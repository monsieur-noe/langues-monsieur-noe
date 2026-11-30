// Album des boss (cahier §7.15) : chaque boss battu (normal, difficile, Expert) y entre avec son dessin, comme dans un
// Pokédex. Gardé sur l'appareil seulement (clé `album`, comme le héros), jamais envoyé ; rien en mode classe.
// Les boss pas encore battus s'y voient en ombre. Cadre bronze, argent ou or selon le niveau.
import { el, icone, LANGUES } from './outils.js?v=7a968cf9';
import { cheminChapitre, chargerTexte, lireChapitre, lireCatalogue } from './donnees.js?v=7a968cf9';

const CLE = 'album';
export const NIVEAUX = [
  { id: 'normal', jeu: 'boss', nom: 'Normal', fichier: 'boss', etoiles: 1 },
  { id: 'difficile', jeu: 'boss-difficile', nom: 'Difficile', fichier: 'boss-difficile', etoiles: 2 },
  { id: 'expert', jeu: 'boss-expert', nom: 'Expert', fichier: 'boss-expert', etoiles: 3 },
];
// Boss secret (easter egg, 2026-11-26) : Monsieur Noé, une seule carte (n° 82), invisible tant qu'il n'est pas battu.
const SECRET = { id: 'secret', nom: 'Secret', etoiles: 4 };
const FORME = /^([a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+\/(normal|difficile|expert)|secret)$/;

// État vide, ou lu sans faire confiance au carnet du navigateur (bloqué, vide ou abîmé : null = refusé).
export function lireEtat(brut) {
  const e = JSON.parse(brut);
  const ok = (l) => (Array.isArray(l) ? [...new Set(l.filter((c) => typeof c === 'string' && FORME.test(c)))] : []);
  return { battus: ok(e?.battus), nouveaux: ok(e?.nouveaux) };
}
function lire() {
  try { return lireEtat(localStorage.getItem(CLE)); } catch { return null; }
}
function ecrire(e) {
  try { localStorage.setItem(CLE, JSON.stringify(e)); return true; } catch { return false; }
}

// Une victoire : le boss entre dans l'album s'il n'y était pas (et reste « nouveau » jusqu'à ce qu'on le regarde).
export function noter(etat, cle) {
  if (etat.battus.includes(cle)) return { etat, nouveau: false };
  return { etat: { battus: [...etat.battus, cle], nouveaux: [...etat.nouveaux, cle] }, nouveau: true };
}

export const cleBoss = (langue, annee, chapitre, niveau) => `${langue}/${annee}/${chapitre}/${niveau}`;
// Ce boss est-il déjà dans l'album ? (Boss secret : plus de chances après le boss Expert du chapitre.) Album refusé : non.
export const dejaBattu = (cle) => Boolean(lire()?.battus.includes(cle));

// Années complètes (v2.03) : tous les boss de tous les chapitres d'une année (d'une langue) battus. Clés « nl/p3 ».
export function anneesCompletes(chapitres, battus) {
  const annees = new Set(chapitres.map((c) => `${c.langue}/${c.annee}`));
  return [...annees].filter((a) => chapitres.filter((c) => `${c.langue}/${c.annee}` === a)
    .every((c) => NIVEAUX.every((n) => battus.includes(cleBoss(c.langue, c.annee, c.chapitre, n.id)))));
}
const nomAnnee = (annee) => (annee === 'grammaire' ? 'grammaire' : annee.toUpperCase());

// Dessin du boss : celui du niveau, sinon le dessin de base assombri (comme dans le combat, `de-base`) ; sans dessin, « ? ».
// Boss secret : l'avatar de l'enseignant (pose « attaque »).
function dessin(dossier, niveau) {
  const secret = niveau.id === 'secret';
  const img = el('img', { class: 'dessin-album', src: secret ? 'contenu/avatar/attaque.png' : `${dossier}${niveau.fichier}.png`, alt: '', loading: 'lazy', decoding: 'async' });
  img.addEventListener('error', () => {
    if (niveau.id !== 'normal' && !secret && !img.classList.contains('de-base')) {
      img.classList.add('de-base');
      img.src = `${dossier}boss.png`;
    } else img.replaceWith(el('span', { class: 'dessin-album sans-dessin', 'aria-hidden': 'true' }, '?'));
  });
  return img;
}

function etoiles(n) {
  return el('span', { class: 'etoiles-album', 'aria-hidden': 'true' }, ...Array.from({ length: n }, () => icone('etoile')));
}

// Fin d'un combat gagné : le boss entre dans l'album. Nouveau : une carte retournée qui se dévoile ; déjà là : rien.
// S'il complète l'année : le cadre devient doré et `feter` lance la pluie d'étoiles (celle du combat).
export function entrerAlbum(langue, annee, chapitre, niveauId, dossier, feter = () => {}) {
  const etat = lire();
  const secret = niveauId === 'secret';
  const niveau = secret ? SECRET : NIVEAUX.find((n) => n.id === niveauId);
  if (!etat || !niveau || !chapitre) return '';
  const { etat: neuf, nouveau } = noter(etat, secret ? 'secret' : cleBoss(langue, annee, chapitre, niveauId));
  if (!nouveau || !ecrire(neuf)) return '';
  const complet = !secret && NIVEAUX.every((n) => neuf.battus.includes(cleBoss(langue, annee, chapitre, n.id)));
  const texte = el('div', {}, el('p', { class: 'titre-album' }, secret ? 'Le boss secret est dans ton album !' : 'Nouveau boss dans ton album !'),
    complet ? el('p', { class: 'progres' }, 'Les 3 boss de ce chapitre sont à toi !') : '',
    el('p', {}, 'Va voir « Mon album » à l\'accueil.'));
  const boite = el('div', { class: 'album-bilan', role: 'status' },
    el('span', { class: 'carte-tournante', 'aria-hidden': 'true' },
      el('span', { class: 'face-dos' }, icone('etoile')),
      el('span', { class: `carte-boss ${niveau.id} battu` }, dessin(dossier, niveau), etoiles(niveau.etoiles)),
      ...[1, 2, 3, 4, 5, 6].map(() => el('i', { class: 'eclat-album' }))),
    texte);
  // Année complète ? Il faut la liste des chapitres de l'année (catalogue) ; sans elle, rien de plus.
  if (complet) {
    chargerTexte('contenu/catalogue.txt').then((t) => {
      const chapitres = lireCatalogue(t).chapitres.filter((c) => c.langue === langue && c.annee === annee);
      if (!anneesCompletes(chapitres, neuf.battus).length || !boite.isConnected) return;
      const francais = (LANGUES.find((l) => l.code === langue)?.francais || '').toLowerCase();
      texte.querySelector('.progres').replaceWith(el('p', { class: 'progres' }, `Tu as tous les boss de ${nomAnnee(annee)}${francais ? ` en ${francais}` : ''} !`));
      boite.classList.add('annee-doree');
      setTimeout(() => { if (boite.isConnected) feter(boite.closest('.bilan') || boite); }, 2200); // après la carte retournée
    }).catch(() => {});
  }
  return boite;
}

// Accueil : « Mon album », replié comme le héros. Rien si le navigateur refuse de garder l'album.
// Les cartes ne sont fabriquées qu'à la première ouverture (81 dessins : pas chargés pour rien).
export function encadreAlbum(chapitres) {
  let etat = lire();
  if (!etat || !chapitres.length) return null;
  // shortcut: chaque chapitre du catalogue compte 3 boss (vrai pour tous aujourd'hui) ; un chapitre trop petit pour l'Expert garderait une ombre.
  const total = chapitres.length * NIVEAUX.length;
  // Le boss secret compte en plus : « 82 / 81 », la surprise.
  const compte = () => chapitres.reduce((s, c) => s + NIVEAUX.filter((n) => etat.battus.includes(cleBoss(c.langue, c.annee, c.chapitre, n.id))).length,
    etat.battus.includes('secret') ? 1 : 0);
  const compteur = el('span', { class: 'compteur-album' });
  const pages = el('div', { class: 'pages-album' });
  const boite = el('details', { class: 'album-accueil' },
    el('summary', {}, el('span', { class: 'livre-album', 'aria-hidden': 'true' }, icone('livre')), el('span', {}, 'Mon album'), compteur,
      el('span', { class: 'ouvrir-flammes', 'aria-hidden': 'true' }, icone('droite'))),
    el('span', { class: 'couverture-album', 'aria-hidden': 'true' }, icone('livre')),
    pages);
  const maj = () => {
    const n = compte();
    compteur.textContent = `${n} / ${total}`;
    boite.classList.toggle('a-du-nouveau', etat.nouveaux.length > 0);
  };
  // Une année complète au moins : le livre devient doré (v2.03).
  const faites = anneesCompletes(chapitres, etat.battus);
  boite.classList.toggle('livre-dore', faites.length > 0);
  const fenetre = el('dialog', { class: 'fiche-album', 'aria-label': 'Un boss de mon album' });
  fenetre.addEventListener('click', (e) => { if (e.target === fenetre) fenetre.close(); }); // toucher à côté : fermer
  let numero = 0;
  const carte = (c, niveau) => {
    const cle = c ? cleBoss(c.langue, c.annee, c.chapitre, niveau.id) : 'secret'; // c vide : le boss secret
    const battu = etat.battus.includes(cle);
    const nouveau = etat.nouveaux.includes(cle);
    const dossier = c ? cheminChapitre(c.langue, c.annee, c.chapitre) : '';
    const n = ++numero;
    const b = el('button', { type: 'button', class: `carte-boss ${niveau.id} ${battu ? 'battu' : 'ombre'}${nouveau ? ' nouveau' : ''}`,
      style: `--i:${n % 30}`, 'aria-label': `${c ? c.titre : SECRET_NOM}, boss ${niveau.nom.toLowerCase()}${battu ? '' : ', pas encore battu'}${nouveau ? ', nouveau' : ''}` },
    dessin(dossier, niveau), etoiles(niveau.etoiles), nouveau ? el('span', { class: 'pastille-nouveau', 'aria-hidden': 'true' }, icone('etoile')) : '');
    b.addEventListener('click', () => {
      if (nouveau && etat.nouveaux.includes(cle)) {
        const neuf = { ...etat, nouveaux: etat.nouveaux.filter((x) => x !== cle) };
        if (ecrire(neuf)) etat = neuf;
        b.classList.remove('nouveau');
        b.querySelector('.pastille-nouveau')?.remove();
        maj();
      }
      ouvrirFiche(fenetre, c, niveau, n, total, battu, dossier);
    });
    return b;
  };
  const remplir = () => {
    for (const l of LANGUES) {
      // Rangés par année (la grammaire en dernier), puis dans l'ordre du catalogue.
      const annee = (c) => (c.annee === 'grammaire' ? 'z' : c.annee);
      const siens = chapitres.filter((c) => c.langue === l.code).sort((a, b) => annee(a).localeCompare(annee(b)) || a.ordre - b.ordre);
      if (!siens.length) continue;
      pages.append(el('h3', { class: 'langue-album', lang: l.code }, l.nom),
        el('ul', { class: 'chapitres-album' }, ...siens.flatMap((c, i) => {
          const cartes = NIVEAUX.map((niveau) => carte(c, niveau));
          const complet = cartes.every((b) => b.classList.contains('battu'));
          // Année complète : un bandeau doré avant son premier chapitre.
          const premier = i === 0 || siens[i - 1].annee !== c.annee;
          const bandeau = premier && faites.includes(`${c.langue}/${c.annee}`)
            ? [el('li', { class: 'annee-complete' }, icone('etoile'), `Tous les boss de ${nomAnnee(c.annee)} !`, icone('etoile'))] : [];
          return [...bandeau, el('li', { class: complet ? 'complet' : '' },
            el('p', { class: 'chapitre-album' }, el('span', { lang: c.langue }, c.titre),
              el('span', { class: 'annee-album' }, c.annee === 'grammaire' ? 'G' : c.annee.toUpperCase()),
              complet ? el('span', { class: 'complet-album' }, icone('etoile'), 'Complet') : ''),
            el('div', { class: 'cartes-album' }, ...cartes))];
        })));
    }
    // Boss secret : sa carte n'existe qu'une fois battu (personne ne sait qu'il existe avant).
    if (etat.battus.includes('secret')) {
      numero = total;
      pages.append(el('h3', { class: 'langue-album' }, 'Boss secret'), el('div', { class: 'cartes-album' }, carte(null, SECRET)));
    }
    pages.append(fenetre);
  };
  boite.addEventListener('toggle', () => {
    if (!boite.open) return;
    if (!pages.childElementCount) remplir();
    // Le livre s'ouvre et les cartes arrivent une à une (CSS), à chaque ouverture.
    boite.classList.remove('ouvre');
    void boite.offsetWidth;
    boite.classList.add('ouvre');
  });
  maj();
  return boite;
}

// La fiche d'un boss, en grand : la carte se retourne en grandissant. Son nom vient de la ligne « boss: » du chapitre.
const SECRET_NOM = 'Monsieur Noé';
function ouvrirFiche(fenetre, c, niveau, n, total, battu, dossier) {
  const nom = el('p', { class: 'nom-album' }, !c ? SECRET_NOM : battu ? '…' : '???');
  const grande = el('div', { class: `grande-carte carte-boss ${niveau.id} ${battu ? 'battu' : 'ombre'}` },
    el('span', { class: 'numero-album' }, `n° ${n}`), dessin(dossier, niveau), etoiles(niveau.etoiles),
    battu ? el('span', { class: 'reflet-album', 'aria-hidden': 'true' }) : '');
  const fermer = el('button', { type: 'button', class: 'action secondaire' }, 'Fermer');
  fermer.addEventListener('click', () => fenetre.close());
  // Boss secret : pas de bouton « Le combattre » (il ne vient qu'au hasard, une fois sur 100).
  if (!c) {
    fenetre.replaceChildren(grande, nom, el('p', { class: 'detail-album' }, 'Boss secret · Expert'),
      el('p', { class: 'detail-album' }, 'Tu l\'as trouvé et battu !'), el('p', { class: 'boutons-album' }, fermer));
    fenetre.showModal();
    fermer.focus();
    return;
  }
  if (battu) {
    chargerTexte(`${dossier}chapitre.txt`).then((t) => {
      const b = lireChapitre(t).boss;
      nom.textContent = b ? b[0].toUpperCase() + b.slice(1) : 'Le monstre';
    }).catch(() => { nom.textContent = 'Le monstre'; });
  }
  const lien = el('a', { class: 'action', href: `chapitre.html?langue=${c.langue}&annee=${c.annee}&chapitre=${c.chapitre}&rubrique=joue&jeu=${niveau.jeu}` },
    icone('epee'), battu ? 'Le combattre encore' : 'Le combattre');
  fenetre.replaceChildren(
    grande,
    nom,
    el('p', { class: 'detail-album' }, el('span', { lang: c.langue }, c.titre), ` · ${niveau.nom}`),
    el('p', { class: 'detail-album' }, battu ? 'Tu l\'as battu !' :'Bats-le pour le voir !'),
    el('p', { class: 'boutons-album' }, lien, fermer));
  fenetre.showModal();
  fermer.focus();
}
