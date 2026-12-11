// Accueil (cahier §7.12) : « Mon héros », replié comme les flammes. Ouvert : le héros en grand, et une ligne par pièce
// avec deux flèches (rien à glisser), et le prénom facultatif. Chaque changement est gardé aussitôt sur l'appareil.
// Récompenses : seules celles que le record des flammes a gagnées se voient ; la suivante est annoncée.
import { el, icone } from './outils.js?v=db6e514a';
import { PIECES, RECOMPENSES, DANSE_VICTOIRE, permis, auHasard, dessinerHeros, dessinerDecor, lireHeros, garderHeros, lirePrenom, garderPrenom, nettoyerPrenom, chapeauDuJour, chapeauPorte, mettreChapeau, NOMS_CHAPEAUX } from './heros.js?v=db6e514a';
import { lireProgres, palier } from './flammes.js?v=db6e514a';

export function encadreHeros() {
  let h = lireHeros();
  const progres = lireProgres(); // null : mémoire refusée, aucune récompense
  const record = progres ? progres.record : 0;
  const petit = el('span', { class: 'heros-petit', 'aria-hidden': 'true' });
  const grand = el('div', { class: 'heros-grand', 'aria-hidden': 'true' });
  const annonce = el('p', { class: 'cache-oeil', 'aria-live': 'polite' });
  const valeurs = {};
  const montrer = () => {
    const dessin = dessinerHeros(h); // dessin du site, aucune donnée venue de l'extérieur
    petit.innerHTML = dessin;
    grand.innerHTML = dessinerDecor(h) + dessin; // décor gagné (récompense) derrière le grand héros
    for (const p of PIECES) if (valeurs[p.cle]) valeurs[p.cle].textContent = p.choix[h[p.cle]].nom;
  };
  const changer = (nouveau, message) => {
    h = nouveau;
    garderHeros(h);
    montrer();
    annonce.textContent = message;
  };
  // Une ligne par pièce ; les flèches ne passent que par les choix permis. Récompense sans aucun choix gagné : pas de ligne.
  const ligne = (p) => {
    const ok = permis(p, record);
    if (p.recompense && ok.length < 2) return null;
    valeurs[p.cle] = el('span', { class: 'valeur-heros' });
    const fleche = (pas, nom, sens) => {
      const b = el('button', { type: 'button', class: 'defile', 'aria-label': `${p.nom} : ${sens}` }, icone(nom));
      b.addEventListener('click', () => {
        const n = ok[(Math.max(ok.indexOf(h[p.cle]), 0) + pas + ok.length) % ok.length];
        changer({ ...h, [p.cle]: n }, `${p.nom} : ${p.choix[n].nom}`);
        // Récompense changée : le héros bondit, le compagnon saute, le décor apparaît en fondu, la danse se montre
        // (sauf si l'appareil demande moins d'animations).
        if (!p.recompense || matchMedia('(prefers-reduced-motion: reduce)').matches || !grand.animate) return;
        if (p.cle === 'danse' && n) grand.animate(DANSE_VICTOIRE, { duration: 1200 });
        else grand.lastElementChild.animate([{ transform: 'none' }, { transform: 'translateY(-6px) scale(1.04)' }, { transform: 'none' }], { duration: 350, easing: 'ease-out' });
        if (p.cle === 'compagnon' || p.cle === 'grandi') grand.querySelector('.compagnon')?.animate([{ transform: 'none' }, { transform: 'translateY(-18px)' }, { transform: 'none' }], { duration: 450, delay: 100 });
        if (p.cle === 'decor') grand.querySelector('.decor-heros')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450 });
      });
      return b;
    };
    return el('li', {}, fleche(-1, 'gauche', 'choix précédent'),
      el('span', { class: 'piece-heros' }, el('span', { class: 'nom-piece' }, p.nom), valeurs[p.cle]),
      fleche(1, 'droite', 'choix suivant'));
  };
  const lignes = PIECES.filter((p) => !p.recompense).map(ligne);
  // Pendant une fête (cahier 7.14) : l'accessoire de fête, mis ou enlevé avec les mêmes flèches.
  const fete = chapeauDuJour();
  if (fete) {
    const valeur = el('span', { class: 'valeur-heros' });
    const nom = () => (chapeauPorte() ? NOMS_CHAPEAUX[fete] : 'rien');
    const basculer = () => {
      mettreChapeau(!chapeauPorte());
      valeur.textContent = nom();
      changer(h, `Fête : ${nom()}`);
    };
    const fleche = (icon, sens) => {
      const b = el('button', { type: 'button', class: 'defile', 'aria-label': `Fête : ${sens}` }, icone(icon));
      b.addEventListener('click', basculer);
      return b;
    };
    valeur.textContent = nom();
    lignes.unshift(el('li', {}, fleche('gauche', 'choix précédent'),
      el('span', { class: 'piece-heros' }, el('span', { class: 'nom-piece' }, 'Fête'), valeur), fleche('droite', 'choix suivant')));
  }
  const gagnees = PIECES.filter((p) => p.recompense).map(ligne).filter(Boolean);
  // La prochaine récompense : « Encore 4 jours pour la cape ! » (jours qui manquent à la série du moment).
  const suivante = progres && RECOMPENSES.find((r) => r.n > record);
  const reste = suivante && suivante.n - progres.n;
  const flamme = icone('flamme');
  flamme.setAttribute('class', `ic flamme p${palier(progres ? progres.n : 0).n}`);
  const objectif = suivante ? el('p', { class: 'objectif-heros' }, flamme, `Encore ${reste} jour${reste > 1 ? 's' : ''} pour ${suivante.nom} !`) : '';
  const recompenses = gagnees.length || objectif ? el('div', { class: 'recompenses-heros' },
    el('p', { class: 'titre-recompenses' }, icone('etoile'), 'Mes récompenses'),
    gagnees.length ? el('ul', { class: 'pieces-heros' }, ...gagnees) : '', objectif) : '';
  // Prénom facultatif (v1.96) : la seule chose tapée au clavier sur le site ; affiché à la place de « Moi » contre les monstres.
  const champ = el('input', { type: 'text', id: 'prenom-heros', class: 'prenom-heros', maxlength: '12', autocomplete: 'off',
    autocapitalize: 'words', spellcheck: 'false', enterkeyhint: 'done', placeholder: 'Moi', value: lirePrenom() });
  champ.addEventListener('input', () => {
    const t = nettoyerPrenom(champ.value);
    if (t !== champ.value) champ.value = t;
    garderPrenom(t);
  });
  champ.addEventListener('keydown', (e) => { if (e.key === 'Enter') champ.blur(); });
  const prenom = el('p', { class: 'ligne-prenom' }, el('label', { for: 'prenom-heros' }, 'Mon prénom'), champ);
  const hasard = el('button', { type: 'button', class: 'action' }, icone('tourner'), 'Au hasard');
  // « Au hasard » ne met jamais de récompense, mais n'enlève pas celles que l'élève porte.
  const portees = () => Object.fromEntries(PIECES.filter((p) => p.recompense).map((p) => [p.cle, h[p.cle]]));
  hasard.addEventListener('click', () => changer({ ...auHasard(), ...portees() }, 'Un nouveau héros !'));
  const fini = el('button', { type: 'button', class: 'action' }, icone('etoile'), 'C\'est mon héros !');
  const boite = el('details', { class: 'heros-accueil' },
    el('summary', { class: 'titre-heros' }, petit, el('span', {}, 'Mon héros'),
      el('span', { class: 'ouvrir-flammes', 'aria-hidden': 'true' }, icone('droite'))),
    grand, prenom, el('ul', { class: 'pieces-heros' }, ...lignes), recompenses, el('p', { class: 'boutons-heros' }, hasard, fini), annonce);
  fini.addEventListener('click', () => {
    boite.open = false;
    boite.scrollIntoView({ block: 'nearest' });
  });
  montrer();
  return boite;
}
