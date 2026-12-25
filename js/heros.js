// Héros de l'élève (cahier §7.12, v1.92, décidé par l'enseignant le 2026-11-18) : pièces dessinées par Claude
// d'après les modèles Gemini de l'enseignant (originaux/images monstres jpg/heros-*.jpg, expressions, coiffures) :
// contour noir, traits fins à l'intérieur, ombre sur un côté, grands yeux à reflets, mèches pointues.
// Un héros = un numéro par pièce ; une seule forme par pièce, couleurs et ombres calculées ici. Aucun import.
const K = '#1b1b1f';

// `gagne` : jours de flammes (record, §7.11) qu'il faut pour porter ce choix ; sans lui, toujours permis.
const c = (nom, v, gagne) => ({ nom, v, gagne });
export const PIECES = [
  { cle: 'peau', nom: 'Peau', choix: [c('très claire', '#F9DEC9'), c('claire', '#F2C7A5'), c('dorée', '#DDA67E'),
    c('mate', '#BC7C52'), c('brune', '#8E5636'), c('très foncée', '#5E3A24')] },
  // Stature (demande de l'enseignant le 2026-11-21) : `defaut` = la moyenne, celle des héros faits avant.
  // Taille : bas des jambes (la tête ne change pas) ; silhouette : largeur du corps.
  { cle: 'taille', nom: 'Taille', defaut: 1, choix: [c('petite', 344), c('moyenne', 374), c('grande', 398)] },
  { cle: 'silhouette', nom: 'Silhouette', defaut: 1, choix: [c('mince', 0.9), c('moyenne', 1), c('costaude', 1.16)] },
  { cle: 'contour', nom: 'Forme du visage', choix: [c('ronde', 'rond'), c('ovale', 'ovale'), c('carrée', 'carre')] },
  { cle: 'yeux', nom: 'Yeux', choix: [c('ronds', 'ronds'), c('rieurs', 'rieurs'), c('grands', 'grands'), c('avec des cils', 'cils')] },
  { cle: 'couleurYeux', nom: 'Couleur des yeux', choix: [c('marron', '#6b4423'), c('noirs', '#2a2624'), c('bleus', '#3b82c4'),
    c('verts', '#3f9a57'), c('gris', '#8a9099')] },
  { cle: 'visage', nom: 'Visage', choix: [c('simple', ''), c('taches de rousseur', 't'), c('joues roses', 'j'), c('taches et joues roses', 'tj')] },
  { cle: 'coiffure', nom: 'Coiffure', choix: ['courts', 'hérissés', 'carré', 'longs', 'queue de cheval', 'couettes',
    'tresses', 'chignon', 'bouclés', 'afro', 'rasés'].map((n) => c(n, n)) },
  { cle: 'cheveux', nom: 'Couleur des cheveux', choix: [c('noirs', '#2a2624'), c('bruns', '#6b4423'), c('châtains', '#9a6a3c'),
    c('blonds', '#F2CE5C'), c('roux', '#D2622E'), c('bleus', '#4A90D9'), c('roses', '#E87BB0'), c('verts', '#4CB572'), c('violets', '#8A6AD1')] },
  { cle: 'lunettes', nom: 'Lunettes', choix: [c('aucune', ''), c('rondes', 'rondes'), c('carrées', 'carrees'), c('de soleil', 'soleil', 3)] },
  // Haut et bas séparés, chacun sa couleur (choix de l'enseignant le 2026-11-18). Robe et combinaison sont des hauts :
  // sous la robe, le bas choisi se voit (legging, jean…) ; la combinaison remplace le bas, de la couleur du haut.
  { cle: 'haut', nom: 'Haut', choix: [c('t-shirt', 'tshirt'), c('maillot de sport', 'maillot'), c('pull rayé', 'pull'),
    c('sweat à capuche', 'sweat'), c('chemise à carreaux', 'carreaux'), c('débardeur', 'debardeur'), c('polo', 'polo'),
    c('veste en jean', 'veste'), c('gilet', 'gilet'), c('chemise à fleurs', 'fleurs'), c('robe', 'robe'), c('combinaison', 'combinaison')] },
  { cle: 'couleur', nom: 'Couleur du haut', choix: [c('bleu', '#2F7FD8'), c('rouge', '#E2403F'), c('vert', '#3AA556'), c('jaune', '#F2B12E'),
    c('rose', '#EC4FA8'), c('violet', '#7F66D6'), c('turquoise', '#2BB5A8'), c('orange', '#F27B2A'), c('gris', '#6B6B70'), c('blanc', '#F4F1EA')] },
  { cle: 'motif', nom: 'Dessin', choix: [c('rien', ''), c('étoile', 'etoile'), c('cœur', 'coeur'), c('éclair', 'eclair'),
    c('ballon', 'ballon'), c('note de musique', 'note'), c('arc-en-ciel', 'arcenciel'), c('fusée', 'fusee'), c('dinosaure', 'dino'),
    c('chat', 'chat'), c('soleil', 'soleil'), c('ballon de basket', 'basket')] },
  { cle: 'bas', nom: 'Bas', choix: [c('jean', 'jean'), c('jogging', 'jogging'), c('short', 'short'), c('pantalon à poches', 'cargo'),
    c('jupe', 'jupe'), c('legging', 'legging'), c('salopette', 'salopette'), c('salopette short', 'salopetteShort')] },
  { cle: 'couleurBas', nom: 'Couleur du bas', choix: [c('bleu jean', '#4A74B0'), c('bleu nuit', '#2B3A67'), c('noir', '#34343A'),
    c('gris', '#8A8A90'), c('beige', '#C9AE85'), c('rouge', '#C83A36'), c('vert', '#3E8E50'), c('rose', '#E06AA8')] },
  { cle: 'chaussures', nom: 'Chaussures', choix: [c('baskets', 'baskets'), c('bottines', 'bottines'), c('bottes de pluie', 'bottes'),
    c('sandales', 'sandales'), c('baskets montantes', 'montantes')] },
  { cle: 'couleurChaussures', nom: 'Couleur des chaussures', choix: [c('rouge', '#D93A35'), c('bleu nuit', '#2B3A67'), c('blanc', '#F4F1EA'),
    c('bleu', '#2F7FD8'), c('jaune', '#F2B12E'), c('rose', '#EC4FA8')] },
  { cle: 'marche', nom: 'Je me déplace', choix: [c('à pied', 'pied'), c('en fauteuil roulant', 'fauteuil')] },
  // Poses (v1.99, demande de l'enseignant le 2026-11-26) : quatre dès le départ, deux gagnées avec les flammes
  // (bras levés en V retirés par l'enseignant : aucun vêtement n'allait avec).
  { cle: 'pose', nom: 'Pose', choix: [c('bras le long du corps', ''), c('mains sur les hanches', 'hanches'), c('coucou de la main', 'coucou'),
    c('pouce levé', 'pouce'), c('poing levé', 'poing', 7), c('prêt au combat', 'combat', 60)] },
  // Récompenses (tableau validé par l'enseignant le 2026-11-21, cahier §7.12) : gagnées avec le record des flammes,
  // jamais perdues, portées ou non au choix ; site seulement (le mode classe ne les montre pas).
  { cle: 'tete', nom: 'Sur la tête', recompense: true, choix: [c('rien', ''), c('casquette', 'casquette', 5), c('bonnet', 'bonnet', 5),
    c('bandeau', 'bandeau', 5), c('nœud', 'noeud', 5), c('couronne de fleurs', 'fleurs', 5)] },
  { cle: 'cape', nom: 'Cape', recompense: true, choix: [c('aucune', ''), ...[['rouge', '#E2403F'], ['bleue', '#2F7FD8'], ['violette', '#7F66D6'],
    ['verte', '#3AA556'], ['dorée', '#F2B12E'], ['noire', '#34343A'], ['rose', '#EC4FA8']].map(([n, v]) => c(n, v, 10)),
    c('arc-en-ciel', 'arcenciel', 15), c('étoilée', 'etoilee', 15), c('de feu', 'feu', 15)] },
  { cle: 'compagnon', nom: 'Compagnon', recompense: true, choix: [c('aucun', ''), c('chat', 'chat', 20), c('chien', 'chien', 20),
    c('bébé dragon', 'dragon', 20), c('robot', 'robot', 20), c('lapin', 'lapin', 40), c('hibou', 'hibou', 40), c('bébé licorne', 'licorne', 40)] },
  // Le compagnon grandit (100 jours) : plus grand, avec une médaille (le dragon, des ailes ; le robot, une antenne qui brille).
  { cle: 'grandi', nom: 'Mon compagnon', recompense: true, choix: [c('petit', ''), c('a grandi', 'grand', 100)] },
  // Décor derrière le grand héros de « Mon héros » et du bilan (pas dans l'arène, qui a le sien).
  { cle: 'decor', nom: 'Décor', recompense: true, choix: [c('aucun', ''), c('forêt', 'foret', 12), c('plage', 'plage', 35),
    c('château', 'chateau', 90), c('espace', 'espace', 250)] },
  { cle: 'objet', nom: 'Dans la main', recompense: true, choix: [c('rien', ''), c('épée', 'epee', 30), c('bouclier', 'bouclier', 30),
    c('baguette magique', 'baguette', 30)] },
  { cle: 'armure', nom: 'Armure', recompense: true, choix: [c('aucune', ''), c('casque et armure', 'ca', 50), c('armure', 'a', 50), c('casque', 'c', 50),
    c('casque et armure d\'or', 'cao', 75), c('armure d\'or', 'ao', 75), c('casque d\'or', 'co', 75)] },
  { cle: 'ailes', nom: 'Ailes', recompense: true, choix: [c('aucune', ''), c('d\'ange', 'ange', 100), c('de papillon', 'papillon', 100),
    c('de dragon', 'dragon', 100), c('de feu', 'feu', 150), c('étoilées', 'etoilees', 150)] },
  { cle: 'danse', nom: 'Quand je gagne', recompense: true, choix: [c('sauts de joie', ''), c('danse de victoire', 'victoire', 200)] },
  { cle: 'aura', nom: 'Aura', recompense: true, choix: [c('aucune', ''), c('étoilée', 'etoilee', 300), c('du soleil', 'soleil', 365)] },
];

// Les récompenses, dans l'ordre des paliers des flammes (§7.11) : leur nom pour « Encore 4 jours pour la cape ! ».
export const RECOMPENSES = [
  { n: 3, cle: 'lunettes', nom: 'les lunettes de soleil' }, { n: 5, cle: 'tete', nom: 'les chapeaux' },
  { n: 7, cle: 'pose', nom: 'le poing levé' },
  { n: 10, cle: 'cape', nom: 'la cape' }, { n: 12, cle: 'decor', nom: 'un décor' }, { n: 15, cle: 'cape', nom: 'les capes magiques' }, { n: 20, cle: 'compagnon', nom: 'un compagnon' },
  { n: 30, cle: 'objet', nom: 'l\'épée, le bouclier ou la baguette' }, { n: 35, cle: 'decor', nom: 'un nouveau décor' },
  { n: 40, cle: 'compagnon', nom: 'de nouveaux compagnons' },
  { n: 50, cle: 'armure', nom: 'l\'armure' }, { n: 60, cle: 'pose', nom: 'la pose « prêt au combat »' }, { n: 75, cle: 'armure', nom: 'l\'armure d\'or' },
  { n: 90, cle: 'decor', nom: 'un nouveau décor' },
  { n: 100, cle: 'ailes', nom: 'les ailes' }, { n: 100, cle: 'grandi', nom: 'ton compagnon qui grandit' },
  { n: 150, cle: 'ailes', nom: 'les ailes magiques' }, { n: 200, cle: 'danse', nom: 'la danse de victoire' },
  { n: 250, cle: 'decor', nom: 'un décor magique' },
  { n: 300, cle: 'aura', nom: 'l\'aura étoilée' }, { n: 365, cle: 'aura', nom: 'l\'aura du soleil' },
];
// Numéros des choix qu'un record de `record` jours permet de porter (le mode classe passe 0 : aucune récompense).
export const permis = (p, record) => p.choix.flatMap((ch, i) => (!ch.gagne || ch.gagne <= record ? [i] : []));
// Choix offert le jour où la récompense est gagnée (le premier de son palier).
export const choixDe = (r) => PIECES.find((p) => p.cle === r.cle).choix.findIndex((ch) => ch.gagne === r.n);

// « Au hasard » (demande de l'enseignant le 2026-11-18) : un héros au hasard parmi les pièces existantes, mais
// sans accessoire (lunettes, chapeau, dessin), fauteuil roulant ni récompense : c'est l'élève qui les ajoute.
const SANS_HASARD = ['lunettes', 'motif', 'marche'];
// Seulement les choix du départ (pas les poses gagnées).
export const auHasard = (alea = Math.random) => Object.fromEntries(PIECES.map((p) => {
  const libres = permis(p, 0);
  return [p.cle, p.recompense || SANS_HASARD.includes(p.cle) ? 0 : libres[Math.floor(alea() * libres.length)]];
}));

// Mémoire du héros (cahier §2 et §7.12) : un numéro par pièce, gardé sur l'appareil, jamais envoyé.
const CLE = 'heros';
// Seuls les numéros valides sont gardés (la mémoire du navigateur peut être abîmée) ; sinon le choix par défaut.
export const normaliser = (h) => Object.fromEntries(PIECES.map((p) => {
  const n = h && h[p.cle];
  return [p.cle, Number.isInteger(n) && n >= 0 && n < p.choix.length ? n : p.defaut ?? 0];
}));

// Prénom facultatif (exception décidée par l'enseignant le 2026-11-21, cahier §2 et §3) : affiché à la place de
// « Moi » dans le combat ; 12 lettres au plus, gardé à part du héros (clé `prenom`), jamais envoyé, même en mode classe.
const CLE_PRENOM = 'prenom';
// Lettres (accents compris), espace, trait d'union, apostrophe ; rien d'autre (la mémoire peut être abîmée).
export const nettoyerPrenom = (t) => String(t ?? '').replace(/[^\p{L}' -]/gu, '').replace(/\s+/g, ' ').trimStart().slice(0, 12);
export function lirePrenom() {
  try { return nettoyerPrenom(localStorage.getItem(CLE_PRENOM)).trim(); } catch { return ''; }
}
export function garderPrenom(t) {
  const p = nettoyerPrenom(t).trim();
  try { if (p) localStorage.setItem(CLE_PRENOM, p); else localStorage.removeItem(CLE_PRENOM); } catch { /* refusé : rien de gardé */ }
}
export function garderHeros(h) {
  try { localStorage.setItem(CLE, JSON.stringify(h)); } catch { /* refusé : le héros ne vit que pendant la visite */ }
}
// Premier passage (ou mémoire refusée ou abîmée) : un héros au hasard, gardé si possible.
export function lireHeros() {
  try {
    const brut = localStorage.getItem(CLE);
    if (brut) return normaliser(JSON.parse(brut));
  } catch { /* mémoire refusée ou abîmée */ }
  const h = auHasard();
  garderHeros(h);
  return h;
}

// Le héros de l'élève dans l'arène du combat (cahier §7.12), à la place de l'avatar de l'enseignant :
// même classe « avatar » (mêmes tailles, mêmes mouvements) et même `.pose()`. Les poses de l'avatar deviennent
// trois expressions ; le reste (bond, recul, saut) est fait par les mouvements du combat.
const EXPRESSION = { attaque: 'attaque', aie: 'aie' };
export function herosCombat() {
  const h = lireHeros();
  const boite = document.createElement('span');
  boite.className = 'avatar heros-combat';
  boite.setAttribute('aria-hidden', 'true');
  boite.pose = (pose) => {
    const e = EXPRESSION[pose] || 'content';
    if (boite.dataset.expression === e) return;
    boite.dataset.expression = e;
    boite.innerHTML = dessinerHeros(h, e); // dessin du site, aucune donnée venue de l'extérieur
  };
  boite.pose('neutre');
  boite.nom = lirePrenom() || 'Moi'; // nom du cadre des cœurs
  boite.hautTete = hautTete(h); // pour poser la couronne de la victoire expert
  const v = valeurs(h);
  if (v.danse) boite.danse = DANSE_VICTOIRE; // récompense des 200 jours : remplace les deux sauts de joie
  boite.objet = v.objet; // l'attaque change selon l'objet (jeu-boss.js)
  boite.ailes = !!v.ailes; // avec des ailes, j'arrive en volant
  return boite;
}
// Danse de victoire (récompense des 200 jours) : un saut, une pirouette en l'air, deux petits sauts ; 1,2 s.
export const DANSE_VICTOIRE = [{ transform: 'none' }, { transform: 'translateY(-1rem)' },
  { transform: 'translateY(-1.6rem) rotateY(180deg)' }, { transform: 'translateY(-1rem) rotateY(360deg)' },
  { transform: 'none' }, { transform: 'translateY(-.6rem) rotate(-8deg)' }, { transform: 'none' },
  { transform: 'translateY(-.6rem) rotate(8deg)' }, { transform: 'none' }];

// Teinte plus foncée (ombre) ou plus claire (rayures, reflets) d'une couleur « #rrggbb ».
const teinte = (h, f) => '#' + [1, 3, 5].map((i) => {
  const v = parseInt(h.slice(i, i + 2), 16);
  return Math.round(f < 1 ? v * f : v + (255 - v) * (f - 1)).toString(16).padStart(2, '0');
}).join('');
const ombre = (h) => teinte(h, 0.8);

// Le même dessin, et son reflet de l'autre côté (le héros est vu de face).
const miroir = (s) => s + `<g transform="matrix(-1 0 0 1 300 0)">${s}</g>`;
// Une forme pleine, son ombre, puis son contour par-dessus (l'ombre ne mange pas le trait).
const forme = (d, fond, dedans = '') => `<path d="${d}" fill="${fond}" stroke="none"/>${dedans}<path d="${d}" fill="none"/>`;
// Un « tube » (bras, jambe, tresse) : trait noir épais, puis la couleur par-dessus.
const tube = (d, coul, l) => `<path d="${d}" fill="none" stroke-width="${l + 12}"/><path d="${d}" fill="none" stroke="${coul}" stroke-width="${l}"/>`;
const fin = (d, coul = K, l = 3) => `<path d="${d}" fill="none" stroke="${coul}" stroke-width="${l}"/>`;

// Boucles (bouclés, afro) : des ronds sur une ellipse, de l'angle a0 à a1 (degrés, 0 = à droite, sens horaire).
const boucles = (cx, cy, rx, ry, a0, a1, n, r, coul) => Array.from({ length: n }, (_, i) => {
  const a = ((a0 + ((a1 - a0) * i) / (n - 1)) * Math.PI) / 180;
  return `<circle cx="${Math.round(cx + rx * Math.cos(a))}" cy="${Math.round(cy + ry * Math.sin(a))}" r="${r}" fill="${coul}"/>`;
}).join('');

// Cheveux derrière la tête, puis devant (mèches pointues des modèles Gemini). `h` couleur, `o` son ombre.
const MECHES = 'L212 98 L204 106 L198 80 L184 94 L174 66 L160 86 L150 62 L138 86 L124 66 L116 92 L102 78 L94 104 L88 96Z';
const LISSE = (h) => forme('M80 112 C74 52 108 26 150 26 C192 26 226 52 220 112 Q210 76 176 66 Q150 80 116 72 Q90 82 80 112Z', h)
  + fin('M120 36 Q108 50 104 66 M178 34 Q194 46 200 64', teinte(h, 0.62));
const RAIE = (h) => forme('M80 114 C74 54 108 26 150 28 C192 26 226 54 220 114 Q214 70 156 52 L150 66 L144 52 Q86 70 80 114Z', h)
  + fin('M128 40 Q110 56 100 80 M172 40 Q190 56 200 80', teinte(h, 0.62));
const ARRIERE = {
  'carré': (h) => forme('M74 104 C68 38 110 20 150 20 C190 20 232 38 226 104 L230 196 L216 202 L208 194 L196 200 L104 200 L92 194 L84 202 L70 196Z', h),
  longs: (h) => forme('M72 104 C64 38 110 18 150 18 C190 18 236 38 228 104 L238 232 L224 246 L216 232 L206 254 L196 204 L104 204 L94 254 L84 232 L76 246 L62 232Z', h)
    + fin('M78 150 Q80 200 72 226 M222 150 Q220 200 228 226', teinte(h, 0.62)),
  'queue de cheval': (h) => forme('M186 36 C252 24 270 108 256 172 C250 204 236 222 220 232 L226 200 L212 210 C226 158 224 100 194 70Z', h)
    + fin('M214 60 Q244 100 236 170', teinte(h, 0.62)),
  couettes: (h) => miroir(forme('M92 120 C70 126 62 160 60 208 L72 198 L78 212 L86 194 C86 168 94 150 104 142Z', h)
    + `<rect x="82" y="120" width="18" height="14" rx="5" fill="#F2B12E" transform="rotate(-30 91 127)"/>`),
  tresses: (h) => miroir([142, 166, 190, 214, 238].map((y, i) => `<ellipse cx="${88 - i * 2}" cy="${y}" rx="13" ry="15" fill="${h}"/>`).join('')
    + `<rect x="73" y="252" width="20" height="10" rx="4" fill="#F2B12E"/><path d="M76 262 L72 280 L82 270 L88 282 L90 262Z" fill="${h}"/>`),
  chignon: (h) => `<circle cx="150" cy="26" r="26" fill="${h}"/>` + fin('M134 18 Q150 6 166 20 M136 32 Q152 22 164 34', teinte(h, 0.62)),
  'bouclés': (h) => boucles(150, 116, 80, 90, 160, 380, 15, 24, h) + `<circle cx="74" cy="178" r="22" fill="${h}"/><circle cx="226" cy="178" r="22" fill="${h}"/>`
    + `<ellipse cx="150" cy="116" rx="80" ry="90" fill="${h}" stroke="none"/>`,
  afro: (h) => boucles(150, 108, 98, 80, 0, 340, 18, 24, h) + `<ellipse cx="150" cy="108" rx="98" ry="80" fill="${h}" stroke="none"/>`
    + fin('M92 60 q8 -8 14 0 M190 54 q8 -8 14 0 M220 110 q8 -8 14 0 M68 120 q8 -8 14 0 M150 26 q8 -8 14 0', teinte(h, 0.62)),
};
const AVANT = {
  courts: (h) => forme(`M80 112 C72 60 100 22 150 24 C200 22 230 56 222 112 ${MECHES}`, h)
    + `<path d="M146 28 Q150 8 170 6 Q158 16 162 30Z" fill="${h}"/>` + fin('M120 40 L110 64 M172 36 L184 60 M198 52 L206 76 M140 44 L134 64', teinte(h, 0.62)),
  'hérissés': (h) => forme(`M80 112 L70 72 L94 80 L86 38 L112 54 L114 12 L136 40 L150 2 L166 38 L188 12 L190 52 L214 36 L208 78 L230 72 L222 112 ${MECHES}`, h)
    + fin('M112 40 L118 66 M150 20 L150 50 M186 34 L180 64', teinte(h, 0.62)),
  'carré': (h) => forme('M80 112 C74 56 106 26 150 26 C194 26 226 56 220 112 L210 92 L202 100 L196 80 L180 90 L172 74 L158 86 L150 72 L140 86 L126 74 L118 90 L102 80 L96 100 L88 92Z', h)
    + fin('M126 40 L116 66 M174 40 L184 66', teinte(h, 0.62)),
  longs: (h) => forme('M80 116 C74 54 108 24 150 24 C196 24 228 56 220 116 Q212 82 186 70 Q164 100 120 86 Q96 88 80 116Z', h)
    + fin('M130 38 Q160 46 184 70 M108 50 Q98 70 92 92', teinte(h, 0.62)),
  'queue de cheval': LISSE, couettes: RAIE, tresses: RAIE, chignon: LISSE,
  'bouclés': (h) => [100, 124, 150, 176, 200].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 54 : 64}" r="18" fill="${h}"/>`).join(''),
  afro: (h) => forme('M86 100 Q92 46 150 42 Q208 46 214 100 Q190 72 150 70 Q110 72 86 100Z', h),
  'rasés': (h) => `<path d="M86 102 C86 50 116 34 150 34 C184 34 214 50 214 102 Q200 72 150 68 Q100 72 86 102Z" fill="${h}" opacity=".6" stroke-width="4"/>`,
};

// Yeux et sourcils (sourcils de la couleur des cheveux) selon l'expression : content, attaque, aie.
function yeux(forme, expression, sourcil, iris) {
  const s = (d) => `<path d="${d}" fill="${sourcil}" stroke-width="3"/>`;
  if (expression === 'aie') return miroir(s('M108 106 Q124 96 140 90 Q128 100 110 110Z') + fin('M110 112 L134 121 L112 130', K, 5));
  const sourcils = miroir(s(expression === 'attaque' ? 'M106 90 Q126 94 142 108 Q124 102 108 98Z' : 'M108 98 Q124 86 142 96 Q126 92 110 102Z'));
  if (forme === 'rieurs') return sourcils + miroir(fin('M112 124 Q126 108 140 124', K, 5));
  const g = forme === 'grands' ? 1.18 : 1;
  const oeil = (x, dx) => `<ellipse cx="${x}" cy="120" rx="${15 * g}" ry="${17 * g}" fill="#fff" stroke-width="4"/>`
    + `<circle cx="${x + dx}" cy="123" r="${10 * g}" fill="${iris}" stroke="none"/><circle cx="${x + dx}" cy="123" r="${5.5 * g}" fill="${K}" stroke="none"/>`
    + `<circle cx="${x + dx - 4}" cy="118" r="${3.8 * g}" fill="#fff" stroke="none"/><circle cx="${x + dx + 4}" cy="128" r="1.8" fill="#fff" stroke="none"/>`;
  const cils = forme === 'cils' || forme === 'grands'
    ? miroir(fin(`M${112 - 3 * g} ${108 - 4 * g} L104 100 M${110 - 2 * g} ${114 - 2 * g} L102 110`, K, 3.5)) : '';
  return sourcils + oeil(126, 1) + oeil(174, -1) + cils;
}

const BOUCHE = {
  content: fin('M126 154 Q150 172 174 154', K, 4) + fin('M144 174 Q150 177 156 174', K, 2.5),
  attaque: fin('M130 160 Q152 166 172 152', K, 4) + fin('M170 148 Q175 153 172 158', K, 3) + fin('M144 174 Q150 177 156 174', K, 2.5),
  aie: `<ellipse cx="150" cy="160" rx="7" ry="9" fill="#7a2230" stroke-width="3.5"/>` + fin('M144 176 Q150 179 156 176', K, 2.5),
};

const joues = (v) => (v.includes('j') ? miroir(`<ellipse cx="108" cy="142" rx="15" ry="9" fill="#F08A8A" opacity=".45" stroke="none"/>`) : '')
  + (v.includes('t') ? miroir([[100, 138], [108, 144], [116, 139], [104, 148], [114, 149]].map(([x, y]) =>
    `<circle cx="${x}" cy="${y}" r="2.2" fill="#a0583a" stroke="none"/>`).join('')) : '');

const LUNETTES = {
  rondes: `<circle cx="126" cy="120" r="23" fill="none" stroke-width="4.5"/><circle cx="174" cy="120" r="23" fill="none" stroke-width="4.5"/>`
    + fin('M148 120 H152 M103 116 L86 112 M197 116 L214 112', K, 4.5),
  carrees: miroir(`<rect x="103" y="102" width="46" height="38" rx="9" fill="none" stroke-width="4.5"/>` + fin('M103 116 L86 112', K, 4.5)),
  soleil: miroir(`<rect x="103" y="104" width="46" height="34" rx="12" fill="${K}" stroke-width="4.5"/>`
    + fin('M110 112 L120 112', '#fff', 3) + fin('M103 116 L86 112', K, 4.5)),
};

// `fonce` : visière et côté (celle des récompenses garde ses deux rouges).
const casquette = (c, fonce = ombre(c)) => forme('M82 94 C82 44 116 28 150 28 C184 28 218 44 218 94 Q150 80 82 94Z', c, `<path d="M176 36 Q206 50 214 90 Q200 86 190 86 Q190 58 176 36Z" fill="${fonce}"/>`)
  + forme('M84 94 Q150 78 216 94 Q222 106 210 108 Q150 96 90 108 Q78 106 84 94Z', fonce) + `<circle cx="150" cy="30" r="5" fill="${fonce}"/>`;
const TETE = {
  casquette: casquette('#E2403F', '#B42F2E'),
  bonnet: forme('M80 98 C78 32 120 16 150 16 C180 16 222 32 220 98Z', '#5B4BC4')
    + forme('M76 84 Q150 72 224 84 L224 104 Q150 94 76 104Z', '#7F6EE0') + fin('M100 82 V100 M125 78 V96 M150 77 V95 M175 78 V96 M200 82 V100', '#4a3caa', 3)
    + '<circle cx="150" cy="14" r="16" fill="#F4F1EA"/>',
  bandeau: forme('M80 92 Q150 50 220 92 L222 70 Q150 30 78 72Z', '#F27B2A', fin('M84 86 Q150 48 218 86', '#d0601a', 5)),
  noeud: '<path d="M196 50 L224 34 Q230 50 224 68Z M196 50 L170 34 Q164 50 170 68Z" fill="#EC4FA8"/><circle cx="196" cy="50" r="9" fill="#C23A88"/>',
  fleurs: [200, 222, 244, 266, 288, 310, 332].map((a, i) => {
    const r = (a * Math.PI) / 180, x = Math.round(150 + 72 * Math.cos(r)), y = Math.round(100 + 66 * Math.sin(r));
    return `<circle cx="${x}" cy="${y}" r="12" fill="${['#F7A8C8', '#FFD966', '#F4F1EA'][i % 3]}" stroke-width="3.5"/><circle cx="${x}" cy="${y}" r="4" fill="#F27B2A" stroke="none"/>`;
  }).join(''),
};

// Accessoire de fête (cahier 7.14) : porté pendant une fête du site, à la place de « sur la tête » (pas du casque).
// Rentrée : aucun. Jamais en mode classe : seul le site appelle porterFete (saisons.js).
const CHAPEAUX = {
  halloween: forme('M76 98 C76 54 104 36 132 28 Q148 10 188 4 Q164 18 164 34 C206 42 224 64 224 98Z', '#5B3FA0', '<path d="M176 40 C206 48 222 68 224 98 L198 98 C198 74 190 56 176 40Z" fill="#4a3290" stroke="none"/>')
    + forme('M92 80 Q150 70 208 80 L214 94 Q150 84 86 94Z', '#F27B2A') + forme('M34 100 Q150 72 266 100 Q150 124 34 100Z', '#3E2A78'),
  'saint-nicolas': forme('M82 100 L76 40 Q114 14 150 2 Q186 14 224 40 L218 100 Q150 86 82 100Z', '#D93A3A')
    + fin('M150 8 V88', '#F2B12E', 8) + forme('M86 80 Q150 68 214 80 L216 100 Q150 86 84 100Z', '#F2B12E'),
  noel: forme('M80 98 C78 40 118 20 154 20 C196 22 226 50 238 104 L214 96Z', '#D93A3A')
    + forme('M74 84 Q150 70 226 84 L226 106 Q150 94 74 106Z', '#F4F1EA') + '<circle cx="238" cy="108" r="14" fill="#F4F1EA"/>',
  'nouvel-an': `<g transform="rotate(12 150 60)">${forme('M112 50 L150 10 L188 50 Q150 60 112 50Z', '#F2B12E')
    + fin('M136 28 L164 40 M130 40 L170 52', '#fff', 4)}<circle cx="150" cy="11" r="8" fill="#E2403F"/></g>`,
  carnaval: `<g transform="rotate(-12 150 60)">${forme('M112 50 L150 10 L188 50 Q150 60 112 50Z', '#3FA9F5')
    + '<circle cx="143" cy="36" r="4" fill="#FFD966" stroke="none"/><circle cx="158" cy="44" r="4" fill="#EC4FA8" stroke="none"/><circle cx="152" cy="24" r="3.5" fill="#7BD389" stroke="none"/>'}<circle cx="150" cy="11" r="8" fill="#EC4FA8"/></g>`,
  paques: fin('M86 86 Q150 30 214 86', '#EC4FA8', 8)
    + miroir(forme('M114 56 C100 10 110 4 122 6 C134 12 136 40 130 58Z', '#F4F1EA', '<path d="M118 50 C110 20 114 14 120 16 C126 20 128 38 124 50Z" fill="#F7A8C8" stroke="none"/>')),
  'fin-annee': forme('M84 94 C80 -8 220 -8 216 94Z', '#F2CE5C') + forme('M86 78 Q150 66 214 78 L214 92 Q150 80 86 92Z', '#E2403F')
    + forme('M30 96 Q150 66 270 96 Q150 126 30 96Z', '#F2CE5C') + fin('M60 98 Q150 80 240 98', '#d4a72c', 3),
};
export const NOMS_CHAPEAUX = { halloween: 'chapeau de sorcière', 'saint-nicolas': 'mitre de saint Nicolas', noel: 'bonnet de Noël',
  'nouvel-an': 'chapeau du Nouvel An', carnaval: 'chapeau de carnaval', paques: 'oreilles de lapin', 'fin-annee': 'chapeau de paille' };
let feteDuJour = '';
export const porterFete = (f) => { feteDuJour = CHAPEAUX[f] ? f : ''; };
export const chapeauDuJour = () => feteDuJour;
// L'élève a enlevé l'accessoire : on garde le nom de cette fête seulement (il revient à la fête suivante). Mémoire du héros (§2).
const CLE_FETE = 'heros-sans-fete';
const sansFete = () => { try { return localStorage.getItem(CLE_FETE) === feteDuJour; } catch { return false; } };
export function mettreChapeau(oui) {
  try { if (oui) localStorage.removeItem(CLE_FETE); else localStorage.setItem(CLE_FETE, feteDuJour); } catch { /* refusé : rien de gardé */ }
}
export const chapeauPorte = () => !!feteDuJour && !sansFete();

const MOTIF = {
  etoile: `<path d="M0 -20 L6 -7 L20 -6 L9 3 L12 17 L0 9 L-12 17 L-9 3 L-20 -6 L-6 -7Z" fill="#FFD54A"/>`,
  coeur: `<path d="M0 15 C-28 -4 -12 -24 0 -10 C12 -24 28 -4 0 15Z" fill="#F7A8C8"/>`,
  eclair: `<path d="M5 -22 L-11 3 H0 L-5 22 L11 -4 H0Z" fill="#FFD54A"/>`,
  ballon: `<circle r="17" fill="#fff"/><path d="M0 -6 L6 -2 L4 5 L-4 5 L-6 -2Z" fill="${K}" stroke="none"/>`,
  note: `<ellipse cx="-6" cy="12" rx="9" ry="7" fill="${K}" stroke="none"/><path d="M2 12 V-18 Q14 -12 14 -2" fill="none" stroke-width="6"/>`,
  arcenciel: [['#E2403F', 19], ['#F2B12E', 13], ['#2F7FD8', 7]].map(([coul, r]) =>
    `<path d="M${-r} 9 A${r} ${r} 0 0 1 ${r} 9" fill="none" stroke="${K}" stroke-width="10"/><path d="M${-r} 9 A${r} ${r} 0 0 1 ${r} 9" fill="none" stroke="${coul}" stroke-width="5"/>`).join(''),
  fusee: `<path d="M-8 6 L-15 16 L-6 14Z M8 6 L15 16 L6 14Z" fill="#E2403F" stroke-width="3"/><path d="M-4 15 L0 24 L4 15Z" fill="#F27B2A" stroke-width="2.5"/>`
    + `<path d="M0 -22 Q11 -8 8 14 L-8 14 Q-11 -8 0 -22Z" fill="#fff" stroke-width="3.5"/><circle cy="-4" r="4.5" fill="#2F7FD8" stroke-width="3"/>`,
  dino: `<path d="M-20 12 Q-18 -2 -6 -2 Q-2 -16 9 -15 Q19 -14 18 -6 Q17 -2 10 -3 Q14 5 10 12 L5 12 L5 6 L-5 6 L-5 12 L-10 12 Q-14 8 -20 12Z" fill="#4CB572" stroke-width="3"/>`
    + `<circle cx="11" cy="-10" r="1.8" fill="${K}" stroke="none"/>`,
  chat: `<path d="M-13 -6 L-12 -20 L-3 -12 L3 -12 L12 -20 L13 -6 Q14 12 0 13 Q-14 12 -13 -6Z" fill="#F2B12E" stroke-width="3"/>`
    + `<circle cx="-5" cy="-1" r="2" fill="${K}" stroke="none"/><circle cx="5" cy="-1" r="2" fill="${K}" stroke="none"/><path d="M-3 5 Q0 8 3 5" fill="none" stroke-width="2"/>`,
  soleil: `<path d="M0 -21 V-14 M0 14 V21 M-21 0 H-14 M14 0 H21 M-15 -15 L-10 -10 M10 10 L15 15 M-15 15 L-10 10 M10 -10 L15 -15" stroke="#F2B12E" stroke-width="4"/>`
    + `<circle r="10" fill="#FFD54A" stroke-width="3"/>`,
  basket: `<circle r="16" fill="#F27B2A" stroke-width="3"/><path d="M0 -16 V16 M-16 0 H16 M-11 -12 Q-4 0 -11 12 M11 -12 Q4 0 11 12" fill="none" stroke-width="2.5"/>`,
};

// Corps, d'après la stature des modèles Gemini : épaules marquées, buste court, jambes longues,
// bras fins un peu pliés au coude, mains avec doigts.
// Haut d'un seul tenant (manches courtes comprises : pas de couture visible à l'épaule).
const COURTES = 'M120 192 Q150 186 180 192 Q210 192 216 216 L224 236 Q208 243 196 240 L196 282 Q150 292 104 282 L104 240 Q92 243 76 236 L84 216 Q90 192 120 192Z';
const BUSTE = 'M120 192 Q150 186 180 192 Q208 192 212 220 L198 282 Q150 292 102 282 L88 220 Q92 192 120 192Z'; // manches longues : les bras sont dessous
const ROBE = 'M120 192 Q150 186 180 192 Q210 192 216 216 L224 236 Q208 243 198 240 L218 318 Q150 332 82 318 L102 240 Q92 243 76 236 L84 216 Q90 192 120 192Z';
const EPAULES = 'M120 192 Q150 186 180 192 Q208 192 212 220 Q204 232 192 232 L108 232 Q96 232 88 220 Q92 192 120 192Z'; // sous le débardeur
const DEBARDEUR = 'M128 191 Q150 210 172 191 Q186 196 192 214 Q196 230 196 240 L196 282 Q150 292 104 282 L104 240 Q104 230 108 214 Q114 196 128 191Z';
const OMBRE_BUSTE = (t) => `<path d="M180 196 Q196 200 200 214 L196 280 Q188 284 182 285 Q190 240 180 196Z" fill="${ombre(t)}" stroke="none"/>`;
const BANDE = 'M102 268 Q150 278 198 268 L198 284 Q150 294 102 284Z'; // bas du pull, du sweat et du gilet
const COL = 'M132 193 Q141 200 150 199 Q159 200 168 193 L162 212 L150 201 L138 212Z'; // col de chemise et de polo
const DENIM = '#5B84C4';
const LONGUES = ['chemise', 'pull', 'sweat', 'carreaux', 'veste', 'gilet', 'combinaison'];
// Formes des hauts, partagées par tous les héros d'une page (ids identiques, géométrie identique).
const DEFS = `<defs><clipPath id="hb-courtes"><path d="${COURTES}"/></clipPath><clipPath id="hb-buste"><path d="${BUSTE}"/></clipPath></defs>`;
const pointilles = (d, coul) => fin(d, coul, 2.5).replace('/>', ' stroke-dasharray="7 6"/>');
const boutons = (ys, coul = '#fff') => ys.map((y) => `<circle cx="150" cy="${y}" r="2.8" fill="${coul}" stroke-width="2"/>`).join('');

const carreaux = (t, clip) => `<g clip-path="url(#${clip})" stroke="none" fill="${teinte(t, 0.62)}" opacity=".6">`
  + [96, 114, 132, 150, 168, 186, 204].map((x) => `<rect x="${x}" y="186" width="7" height="110"/>`).join('')
  + [204, 222, 240, 258, 276].map((y) => `<rect x="70" y="${y}" width="160" height="7"/>`).join('') + '</g>';
const fleurettes = (clip) => `<g clip-path="url(#${clip})" stroke="none">`
  + [[114, 214], [150, 228], [186, 214], [124, 254], [176, 256], [94, 230], [206, 230], [150, 272]].map(([x, y]) =>
    [0, 72, 144, 216, 288].map((a) => {
      const r = (a * Math.PI) / 180;
      return `<circle cx="${Math.round(x + 6 * Math.cos(r))}" cy="${Math.round(y + 6 * Math.sin(r))}" r="4" fill="#fff"/>`;
    }).join('') + `<circle cx="${x}" cy="${y}" r="3" fill="#F2B12E"/>`).join('') + '</g>';

// Bras fins, un peu écartés du corps, coude léger, main à mi-cuisse. Bras et main sont une seule forme :
// tous les contours d'abord, puis toutes les couleurs par-dessus (aucun trait au poignet).
const BRAS = 'M98 216 Q87 232 87 256 Q86 276 88 294';
const MAIN = 'M86 274 Q80 288 86 298 Q92 306 100 302 Q106 296 104 286 Q104 276 98 272Z';
// Poses (v1.99) : position de chaque bras, dessinée pour le bras gauche (l'autre en miroir). d : le bras ;
// devant : l'avant-bras, dessiné par-dessus le haut ; h : centre de la main ; a : son inclinaison (degrés) ; m : sa forme.
const POS = {
  bas: { d: BRAS, h: [86, 307], a: -22, m: 'main' },
  // Coude écarté, avant-bras par-dessus le haut, poing posé sur la hanche (bien visible, pas dans le dos).
  hanche: { d: 'M98 216 Q80 230 68 250', devant: 'M68 250 Q82 266 98 272', h: [104, 274], a: -70, m: 'poing' },
  coucou: { d: 'M96 220 Q72 236 64 228 Q56 210 60 192', h: [60, 194], a: -14, m: 'ouverte' },
  poing: { d: 'M96 220 Q72 236 64 228 Q56 210 60 188', h: [60, 176], a: -4, m: 'poing' },
  pouce: { d: 'M98 216 Q86 236 86 262 Q72 254 62 238', h: [58, 228], a: 0, m: 'pouce' },
  combat: { d: 'M98 216 Q84 236 80 258', devant: 'M80 258 Q100 252 114 240', h: [120, 236], a: -40, m: 'poing' },
};
// Bras gauche et bras droit de chaque pose ; l'épée et la baguette sont à gauche, le bouclier à droite.
const BRAS_POSE = { '': ['bas', 'bas'], hanches: ['hanche', 'hanche'], coucou: ['bas', 'coucou'], pouce: ['bas', 'pouce'],
  poing: ['poing', 'bas'], combat: ['combat', 'combat'] };
// Mains, dessinées autour de leur centre (haut = vers les doigts) : [contour, couleur et détails].
// Poing vu de face (doigts repliés en travers, pouce par-dessus) ; il serre aussi l'épée et la baguette.
const POING = 'M-13 -4 Q-13 -13 -4 -13 L5 -13 Q13 -13 13 -4 L13 5 Q13 13 4 13 L-4 13 Q-13 13 -13 4Z';
// Main ouverte qui salue (paume vers nous) : paume, quatre doigts écartés, pouce vers le corps ; poignet en 0 0.
const PAUME = 'M-13 -6 Q-14 -24 -9 -27 L9 -27 Q14 -24 13 -6 Q12 2 0 2 Q-12 2 -13 -6Z';
const DOIGTS = 'M-10 -22 L-14 -40 M-3.5 -24 L-5 -46 M3.5 -24 L5 -46 M10 -22 L14 -40 M11 -10 L22 -21';
function mainDe(m, p) {
  if (m === 'ouverte') return [`<path d="${PAUME}" fill="${p}"/><path d="${DOIGTS}" fill="none" stroke-width="12.5"/>`,
    `<path d="${PAUME}" fill="${p}" stroke="none"/><path d="${DOIGTS}" fill="none" stroke="${p}" stroke-width="7"/>`
    + fin('M-6 -10 Q0 -6 6 -10', ombre(p), 2.5)];
  // Pouce levé, comme l'émoji 👍 : pouce épais côté corps, doigts repliés de l'autre côté
  // (jamais un seul doigt fin dressé, qui pourrait se lire comme un geste grossier).
  if (m === 'pouce') return [`<path d="${POING}" fill="${p}"/><path d="M5 -10 L6 -31" fill="none" stroke-width="17"/>`,
    `<path d="${POING}" fill="${p}" stroke="none"/><path d="M5 -10 L6 -31" fill="none" stroke="${p}" stroke-width="11.5"/>`
    + fin('M3 -29 Q6 -32 9 -29', ombre(p), 2.5) + fin('M-13 -4 H2 M-13 2 H2 M-12 8 H1', K, 2.5)];
  return [`<path d="${POING}" fill="${p}"/>`, `<path d="${POING}" fill="${p}" stroke="none"/>`
    + fin('M-11 -6 Q-2 -10 8 -6', K, 2.5) + fin('M-13 0 H4 M-12 6 H4', K, 2.5)];
}
const placer = (q, s) => `<g transform="translate(${q.h[0]} ${q.h[1]}) rotate(${q.a})">${s}</g>`;
// Un bras : ce qui passe sous le haut (`dessous`) et l'avant-bras par-dessus (`dessus`, hanches et combat).
// `tient` : la main serre l'épée ou la baguette ; elle est alors dessinée avec l'objet, par-dessus son manche.
function unBras(q, p, manche, longue, tient) {
  const L = longue ? 14 : 11;
  const tube2 = (d, [contour, couleur] = ['', '']) => `<path d="${d}" fill="none" stroke-width="${L + 10}"/>` + contour
    + `<path d="${d}" fill="none" stroke="${longue ? manche : p}" stroke-width="${L}"/>` + couleur;
  const main = tient ? ['', ''] : mainDe(q.m, p).map((s) => placer(q, s));
  if (q === POS.bas && tient) return { dessous: tube2(BRAS), dessus: '' };
  if (q === POS.bas) return { // exactement le dessin d'avant les poses
    dessous: `<path d="${BRAS}" fill="none" stroke-width="${L + 10}"/>`
      + `<g transform="translate(-8 22)"><path d="${MAIN}" fill="${p}"/></g>`
      + `<path d="${BRAS}" fill="none" stroke="${longue ? manche : p}" stroke-width="${L}"/>`
      + `<g transform="translate(-8 22)"><path d="${MAIN}" fill="${p}" stroke="none"/>`
      + (longue ? `<path d="M86 272 Q96 278 104 272" fill="none" stroke="${ombre(manche)}" stroke-width="4"/>` : '')
      + fin('M92 296 L93 302 M97 294 L99 300 M103 280 Q109 284 106 291', K, 2.5) + '</g>',
    dessus: '' };
  if (q.devant) return { dessous: tube2(q.d), dessus: tube2(q.devant, main) };
  return { dessous: tube2(q.d, main), dessus: '' };
}
const aDroite = (s) => (s ? `<g transform="matrix(-1 0 0 1 300 0)">${s}</g>` : '');

// Le haut (après les bras, qui passent dessous) ; `t` sa couleur, `p` la peau.
function dessinerHaut(haut, t, p, jean = DENIM) {
  if (haut === 'robe') return forme(ROBE, t, `<path d="M180 196 Q196 200 200 214 L216 316 Q206 320 198 322 Q200 256 180 196Z" fill="${ombre(t)}" stroke="none"/>`)
    + pointilles('M90 310 Q150 324 210 310', ombre(t)) + miroir(pointilles('M86 230 Q95 237 104 236', ombre(t)));
  if (haut === 'debardeur') return `<path d="${EPAULES}" fill="${p}" stroke="none"/>` + fin('M88 220 Q92 192 120 192 M180 192 Q208 192 212 220', K, 5)
    + forme(DEBARDEUR, t, OMBRE_BUSTE(t)) + pointilles('M108 274 Q150 284 192 274', ombre(t));
  const longue = LONGUES.includes(haut);
  const fond = haut === 'veste' ? jean : t;
  const clip = longue ? 'hb-buste' : 'hb-courtes';
  const motif = haut === 'carreaux' ? carreaux(t, clip) : haut === 'fleurs' ? fleurettes(clip) : '';
  let s = forme(longue ? BUSTE : COURTES, fond, motif + OMBRE_BUSTE(fond));
  if (!longue) s += miroir(pointilles('M86 230 Q95 237 104 236', ombre(fond)));
  if (haut === 'tshirt' || haut === 'maillot' || haut === 'polo' || haut === 'fleurs') s += pointilles('M108 274 Q150 284 192 274', ombre(t));
  if (haut === 'maillot') s += miroir(fin('M80 232 Q93 239 106 238', '#fff', 4));
  if (haut === 'pull') s += [222, 242, 260].map((y) => `<path d="M100 ${y} H200" stroke="${teinte(t, 1.45)}" stroke-width="9"/>`).join('')
    + `<path d="${BUSTE}" fill="none"/>`;
  if (haut === 'pull' || haut === 'sweat' || haut === 'gilet') s += forme(BANDE, ombre(t));
  if (haut === 'sweat') s += forme('M126 236 H174 L182 264 H118Z', teinte(t, 0.9))
    + forme('M118 198 Q150 176 182 198 Q178 212 150 214 Q122 212 118 198Z', ombre(t));
  if (haut === 'veste') s += forme('M134 194 Q150 204 166 194 L168 285 Q150 290 132 285Z', t, `<path d="M156 200 L166 196 L168 285 L160 286Z" fill="${ombre(t)}" stroke="none"/>`)
    + miroir(forme('M108 220 H128 V238 Q118 242 108 238Z', teinte(jean, 0.85)) + pointilles('M118 198 Q112 240 110 278', teinte(jean, 1.4)));
  if (haut === 'gilet') s += forme('M134 194 Q150 200 166 194 L150 240Z', '#F4F1EA') + fin('M150 240 V270', K, 3) + boutons([248, 260], teinte(t, 1.5));
  if (haut === 'combinaison') s += fin('M150 204 V284', ombre(t), 3.5) + forme('M162 216 H184 V236 Q173 240 162 236Z', ombre(t));
  return s;
}
// Détails qui passent sur le cou : capuche, cordons, cols, encolure.
function detailsCol(haut, t) {
  if (haut === 'sweat') return fin('M143 204 L141 230 M157 204 L159 230', ombre(t), 3.5);
  if (haut === 'maillot') return fin('M137 198 L150 212 L163 198', '#fff', 5);
  if (haut === 'polo') return forme(COL, teinte(t, 0.88)) + fin('M150 204 V226', ombre(t), 3) + boutons([212, 222]);
  if (haut === 'carreaux' || haut === 'fleurs' || haut === 'chemise') return forme(COL, haut !== 'carreaux' ? teinte(t, 0.88) : '#F4F1EA') + fin('M150 204 V282', ombre(t), 3) + boutons([220, 240, 260]);
  if (haut === 'robe' || haut === 'tshirt' || haut === 'debardeur') return fin('M134 198 Q150 208 166 198', ombre(t), 3);
  return '';
}

// Jambes (une seule forme, comme un pantalon) ; `yb` = bas des jambes (plus haut en fauteuil).
const JAMBES = (yb) => `M108 278 Q150 288 192 278 L190 ${yb} L160 ${yb} L153 304 Q150 300 147 304 L140 ${yb} L110 ${yb}Z`;
const NUES = ['short', 'jupe', 'salopetteShort'];
const SHORT = 'M106 278 Q150 288 194 278 L196 314 L156 316 L150 302 L144 316 L104 314Z';
function jambesDe(bas, cb, p, yb) {
  if (NUES.includes(bas)) return forme(JAMBES(yb), p);
  let s = forme(JAMBES(yb), cb, fin(`M122 300 Q119 ${yb - 40} 123 ${yb - 14} M178 300 Q181 ${yb - 50} 179 ${yb - 24}`, ombre(cb), 2.5));
  if (bas === 'jean' || bas === 'cargo' || bas === 'salopette') s += miroir(`<rect x="109" y="${yb - 12}" width="32" height="12" rx="4" fill="${ombre(cb)}"/>`);
  if (bas === 'jogging') s += miroir(fin(`M113 292 L112 ${yb - 10}`, '#fff', 4) + `<rect x="110" y="${yb - 9}" width="30" height="9" rx="4" fill="${ombre(cb)}"/>`);
  if (bas === 'legging') s += miroir(fin(`M119 300 Q116 ${yb - 30} 119 ${yb - 6}`, teinte(cb, 1.35), 3));
  return s;
}
// Ce qui passe par-dessus les chaussures montantes : short, jupe, poches.
function dessusBas(bas, cb) {
  if (bas === 'short' || bas === 'salopetteShort') return forme(SHORT, cb, `<path d="M180 282 L194 279 L196 314 L184 315Z" fill="${ombre(cb)}" stroke="none"/>`);
  if (bas === 'jupe') return forme('M104 276 Q150 286 196 276 L210 326 Q150 338 90 326Z', cb, `<path d="M180 282 L196 280 L210 326 Q200 330 192 330Z" fill="${ombre(cb)}" stroke="none"/>`)
    + fin('M126 290 L120 330 M150 292 L150 334 M174 290 L180 330', ombre(cb), 2.5);
  if (bas === 'cargo') return miroir(forme('M107 316 H124 V340 Q116 344 107 340Z', ombre(cb)) + fin('M107 324 H124', K, 2.5));
  return '';
}
// Salopette : la bavette et les bretelles passent sur le haut.
const bavette = (cb) => forme('M122 222 H178 V286 H122Z', cb, `<path d="M166 224 H176 V284 H168Z" fill="${ombre(cb)}" stroke="none"/>`)
  + miroir(`<rect x="119" y="194" width="12" height="32" rx="6" fill="${cb}"/><circle cx="125" cy="226" r="4.5" fill="#F2B12E"/>`)
  + forme('M136 240 H164 V256 Q150 260 136 256Z', teinte(cb, 0.88));

// Chaussures (dessinées pour la jambe gauche, puis en miroir), réduites à la largeur des jambes.
const SEMELLE = (coul = '#fff') => forme('M96 390 Q122 398 150 390 L150 398 Q122 406 96 400Z', coul);
const reflet = (coul) => `<path d="M128 372 Q144 374 146 388 L134 390 Q136 380 128 372Z" fill="${ombre(coul)}" stroke="none"/>`;
const CHAUSSURES = {
  baskets: (c) => forme('M98 392 Q96 370 122 368 Q146 368 148 388 L148 394 Q122 400 98 396Z', c, reflet(c)) + SEMELLE()
    + fin('M114 374 L130 378 M116 381 L132 384', K, 2.5),
  montantes: (c) => forme('M106 340 H140 L142 372 Q148 376 148 388 L148 394 Q122 400 98 396 Q96 372 106 366Z', c, reflet(c))
    + `<circle cx="131" cy="352" r="6" fill="#fff" stroke-width="3"/>` + SEMELLE() + fin('M112 350 L124 348 M112 358 L124 356 M114 370 L130 374', K, 2.5),
  bottines: (c) => forme('M106 346 H140 L142 372 Q150 378 150 390 L150 396 Q122 402 98 398 Q96 374 106 368Z', c, reflet(c))
    + SEMELLE(teinte(c, 0.55)) + fin('M112 352 L134 360 M134 352 L112 360 M112 364 L134 372 M134 364 L112 372', teinte(c, 1.5), 2.5),
  bottes: (c) => forme('M104 318 H142 L144 374 Q150 380 150 390 L150 396 Q122 402 98 398 Q96 380 104 372Z', c,
    `<path d="M132 320 H142 L144 374 Q140 376 136 376Z" fill="${ombre(c)}" stroke="none"/>`) + SEMELLE(teinte(c, 0.55))
    + fin('M112 328 L112 362', teinte(c, 1.5), 4),
  sandales: (c, p) => forme('M100 390 Q98 372 122 370 Q146 370 146 388 L146 392 Q122 396 100 392Z', p)
    + fin('M112 386 L113 391 M122 387 L123 392 M132 386 L133 391', K, 2) + tube('M104 378 Q122 368 142 378', c, 6) + SEMELLE(c),
};
const chaussures = (forme_, c, p, yb) => miroir(`<g transform="translate(2 ${yb - 374}) translate(122 386) scale(.84) translate(-122 -386)">`
  + CHAUSSURES[forme_](c, p) + '</g>');

// ——— Récompenses (cahier §7.12) ———
const ARGENT = '#C9D1DB';
const OR = '#F2B12E';
// Le même dessin et son reflet autour de x = 0 (compagnons, dessinés autour de leur centre).
const miroir0 = (s) => s + `<g transform="scale(-1 1)">${s}</g>`;
const etoilette = (x, y, k, coul) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -10 Q2 -2 10 0 Q2 2 0 10 Q-2 2 -10 0 Q-2 -2 0 -10Z" fill="${coul}"/>`;
// Cape (derrière le corps, de la couleur choisie) et ses deux fermoirs dorés (devant, sous le cou).
// Capes magiques (15 jours) : arc-en-ciel, étoilée, de feu, dessinées dans la forme de la cape.
const CAPE = 'M100 196 Q150 212 200 196 L250 380 Q150 400 50 380Z';
const FLAMMES_CAPE = (coul, h) => `<path d="M40 400 L50 ${380 - h} Q62 ${330 - h} 80 ${360 - h} Q92 ${300 - h} 112 ${350 - h} Q128 ${290 - h} 150 ${346 - h} Q172 ${290 - h} 188 ${350 - h} Q208 ${300 - h} 220 ${360 - h} Q238 ${330 - h} 250 ${380 - h} L260 400Z" fill="${coul}"/>`;
const CAPES = {
  arcenciel: ['#E2403F', ['#E2403F', '#F27B2A', '#F2B12E', '#3AA556', '#2F7FD8', '#7F66D6'].map((coul, i) =>
    `<rect x="40" y="${196 + i * 34}" width="220" height="36" fill="${coul}"/>`).join('')],
  etoilee: ['#2B3A67', [[80, 340, 1], [120, 290, 0.8], [180, 300, 1.1], [214, 352, 0.9], [150, 360, 0.7], [104, 236, 0.6], [196, 240, 0.7], [66, 372, 0.5]]
    .map(([x, y, k]) => etoilette(x, y, k, '#fde047')).join('')],
  feu: ['#E2403F', FLAMMES_CAPE('#F27B2A', 0) + FLAMMES_CAPE('#FFD54A', -30)],
};
const cape = (t) => {
  const [fond, motif] = CAPES[t] || [t, ''];
  return `<defs><clipPath id="hb-cape"><path d="${CAPE}"/></clipPath></defs>` + forme(CAPE, fond,
    `<g clip-path="url(#hb-cape)" stroke="none">${motif}<path d="M200 196 L250 380 Q230 388 208 392 Q214 290 200 196Z" fill="#000" opacity=".2"/></g>`);
};
const fermoirs = miroir(`<circle cx="124" cy="202" r="7" fill="${OR}" stroke-width="3"/>`);
// Ailes, derrière le dos (dessinées à gauche, puis en miroir).
const PLUMES = 'M120 214 C84 168 30 146 14 172 C30 180 32 192 22 204 C40 206 44 218 34 230 C54 230 58 242 50 256 C74 254 94 246 116 238Z';
const LIGNES_PLUMES = 'M110 222 C80 200 52 190 34 186 M106 232 C82 222 62 216 46 214 M102 240 C86 238 72 238 60 240';
const AILES = {
  ange: miroir(forme(PLUMES, '#fff', fin(LIGNES_PLUMES, '#c9d6e8', 3))),
  // Ailes magiques (150 jours) : de feu, étoilées.
  feu: miroir(forme(PLUMES, '#F27B2A', fin(LIGNES_PLUMES, '#FFD54A', 5) + '<path d="M14 172 C30 180 32 192 22 204 C40 206 44 218 34 230 L60 220 Q40 190 14 172Z" fill="#E2403F" stroke="none"/>')),
  etoilees: miroir(forme(PLUMES, '#2B3A67', '<g stroke="none">' + [[46, 190, 0.7], [80, 214, 0.6], [56, 236, 0.5], [96, 196, 0.45]]
    .map(([x, y, k]) => etoilette(x, y, k, '#fde047')).join('') + '</g>')),
  papillon: miroir(forme('M122 220 C96 158 30 146 24 190 C22 222 72 234 122 228Z', '#8b5cf6',
    `<circle cx="62" cy="192" r="12" fill="#fde047" stroke="none"/><circle cx="92" cy="182" r="6" fill="#fff" stroke="none"/>`)
    + forme('M122 232 C82 236 46 262 58 290 C72 316 110 284 124 240Z', '#EC4FA8', `<circle cx="80" cy="272" r="8" fill="#fde047" stroke="none"/>`)),
  dragon: miroir(forme('M120 212 L42 146 Q50 178 28 190 Q52 204 32 224 Q58 230 44 252 Q72 248 114 238Z', '#3AA556',
    fin('M120 214 L34 192 M118 222 L38 224 M116 230 L50 248', '#2a7a40', 3)) + '<circle cx="42" cy="146" r="5" fill="#F2CE5C"/>'),
};
// Armure : épaulières et plastron (sur le haut), ceinture ; casque à plumet (sur les cheveux).
// Métal : argent (50 jours) ou or (75 jours, choix finissant par « o ») : couleur, ombre, filet, plumet.
const METAL = { argent: [ARGENT, '#aab4c2', OR, '#E2403F'], or: ['#F2CE5C', '#d4a72c', '#fff', '#7F66D6'] };
const armure = ([m, mo, filet]) => miroir(forme('M78 222 Q74 196 114 194 Q120 212 110 232 Q92 238 78 222Z', m, fin('M86 216 Q96 204 110 204', '#fff', 3)))
  + forme('M106 204 Q150 196 194 204 L192 268 Q150 284 108 268Z', m,
    `<path d="M150 200 Q172 200 194 204 L192 268 Q172 278 150 282Z" fill="${mo}" stroke="none"/>`)
  + fin('M150 204 V280', ombre(mo), 3) + fin('M112 210 Q150 202 188 210', filet, 4)
  + forme('M104 268 Q150 286 196 268 L196 284 Q150 300 104 284Z', '#8a6a3c') + `<rect x="140" y="272" width="20" height="18" rx="4" fill="${OR}" stroke-width="3"/>`;
const casque = ([m, mo, filet, plumet]) => forme('M140 18 Q150 -16 176 -20 Q164 0 162 20Z', plumet)
  + forme('M76 114 C68 40 108 14 150 14 C192 14 232 40 224 114 L206 114 Q204 72 150 66 Q96 72 94 114Z', m,
    `<path d="M150 14 C192 14 232 40 224 114 L206 114 Q204 72 150 66Z" fill="${mo}" stroke="none"/>`)
  + fin('M90 92 Q150 50 210 92', filet, 5) + fin('M110 34 Q130 22 150 22', '#fff', 4);
// Objets tenus (v1.99 : dessinés autour de l'endroit où la main les serre, pointe vers le haut) : épée et baguette dans
// la main gauche, dont le poing se referme par-dessus le manche (garde au-dessus, pommeau en dessous) ; bouclier au bras droit.
const OBJETS = {
  epee: '<g transform="scale(1.2) translate(0 3)">'
    + forme('M-7 -24 L-7 -118 L0 -134 L7 -118 L7 -24Z', '#e6ecf2', '<path d="M0 -130 L7 -118 L7 -24 L0 -24Z" fill="#b8c2cf" stroke="none"/>')
    + `<rect x="-24" y="-30" width="48" height="11" rx="5" fill="${OR}"/><rect x="-5" y="-20" width="10" height="34" rx="4" fill="#6b4423"/>`
    + `<circle cy="18" r="7" fill="${OR}"/></g>`,
  baguette: '<g transform="translate(0 14)">' + `<rect x="-4" y="-78" width="8" height="84" rx="4" fill="#6b4423"/>`
    + `<rect x="-5" y="-78" width="10" height="12" rx="3" fill="#F4F1EA"/>`
    + `<g transform="translate(0 -96) scale(1.2)">${MOTIF.etoile}</g></g>`
    + [[-24, -116, 1], [18, -128, 0.7], [-30, -84, 0.6]].map(([x, y, k]) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -10 Q2 -2 10 0 Q2 2 0 10 Q-2 2 -10 0 Q-2 -2 0 -10Z" fill="#FFD54A" stroke-width="2.5"/>`).join(''),
  bouclier: `<g transform="scale(1.15)"><path d="M-36 -40 H36 Q40 4 0 46 Q-40 4 -36 -40Z" fill="#2F7FD8"/>`
    + `<path d="M0 -40 H36 Q40 4 0 46Z" fill="#2564b0" stroke="none"/><path d="M-26 -30 H26 Q28 2 0 34 Q-28 2 -26 -30Z" fill="none" stroke="${OR}" stroke-width="5"/>`
    + `<g transform="translate(0 -2) scale(.9)">${MOTIF.etoile}</g></g>`,
};
// Centre de l'éclat de la victoire, autour de la main : pointe de l'épée, étoile de la baguette, milieu du bouclier.
const ECLAT = { epee: [0, -157], baguette: [0, -82], bouclier: [0, 0] };
// Compagnons, assis à côté du héros (dessinés autour de x = 0, le sol à y = 0).
const yeuxPetits = (y, ec = 8) => miroir0(`<circle cx="${ec}" cy="${y}" r="4.5" fill="${K}" stroke="none"/><circle cx="${ec - 1.5}" cy="${y - 1.5}" r="1.6" fill="#fff" stroke="none"/>`);
const COMPAGNONS = {
  chat: tube('M22 -6 Q46 -12 40 -36', '#F2B12E', 8) + forme('M-24 0 Q-28 -36 0 -40 Q28 -36 24 0Z', '#F2B12E')
    + forme('M-20 -52 L-22 -80 L-8 -68 L8 -68 L22 -80 L20 -52 Q20 -32 0 -32 Q-20 -32 -20 -52Z', '#F2B12E')
    + fin('M-4 -66 L-3 -60 M4 -66 L3 -60', '#c98a1a', 3) + yeuxPetits(-52)
    + '<path d="M-3 -45 H3 L0 -42Z" fill="#EC4FA8" stroke-width="2"/>' + miroir0(fin('M10 -44 L24 -46 M10 -41 L24 -38', K, 2)),
  chien: tube('M22 -8 Q40 -16 38 -30', '#C9AE85', 8) + forme('M-24 0 Q-28 -36 0 -40 Q28 -36 24 0Z', '#C9AE85')
    + forme('M-20 -56 Q-20 -80 0 -80 Q20 -80 20 -56 Q20 -34 0 -34 Q-20 -34 -20 -56Z', '#C9AE85')
    + miroir0(forme('M16 -74 Q32 -70 28 -46 Q20 -46 16 -58Z', '#8a6a3c')) + yeuxPetits(-58)
    + '<ellipse cy="-46" rx="6" ry="4.5" fill="#1b1b1f"/><path d="M-4 -40 Q0 -32 4 -40Z" fill="#EC4FA8" stroke-width="2"/>',
  dragon: tube('M20 -6 Q42 -4 44 -22', '#4CB572', 8) + '<path d="M40 -26 L52 -26 L44 -16Z" fill="#F2CE5C" stroke-width="3"/>'
    + miroir0(forme('M18 -32 L40 -52 L36 -34 L44 -28Z', '#3AA556')) + forme('M-24 0 Q-30 -38 0 -42 Q30 -38 24 0Z', '#4CB572')
    + '<ellipse cy="-16" rx="13" ry="14" fill="#FFD966" stroke-width="3"/>'
    + miroir0('<path d="M8 -74 L14 -90 L18 -72Z" fill="#F2CE5C" stroke-width="3"/>')
    + forme('M-20 -56 Q-20 -80 0 -80 Q20 -80 20 -56 Q20 -36 0 -36 Q-20 -36 -20 -56Z', '#4CB572') + yeuxPetits(-58)
    + miroir0(`<circle cx="5" cy="-45" r="1.8" fill="${K}" stroke="none"/>`),
  robot: fin('M0 -80 V-92', K, 4) + '<circle cy="-94" r="6" fill="#E2403F"/>'
    + miroir0('<rect x="10" y="-10" width="14" height="10" rx="3" fill="#6B6B70"/>')
    + forme('M-22 -40 H22 V-8 Q22 -4 18 -4 H-18 Q-22 -4 -22 -8Z', '#8fa3bf', '<circle cy="-22" r="6" fill="#2BB5A8" stroke="none"/>')
    + forme('M-24 -80 H24 V-48 Q24 -44 20 -44 H-20 Q-24 -44 -24 -48Z', '#b8c7dc')
    + miroir0(`<circle cx="10" cy="-64" r="7" fill="#7ee0f0" stroke-width="3"/><circle cx="10" cy="-64" r="2.5" fill="${K}" stroke="none"/>`)
    + fin('M-8 -52 H8', K, 3),
  // Nouveaux compagnons (40 jours).
  lapin: '<circle cx="24" cy="-12" r="9" fill="#fff" stroke-width="3"/>' + forme('M-24 0 Q-28 -36 0 -40 Q28 -36 24 0Z', '#F4F1EA')
    + miroir0(forme('M6 -72 Q2 -112 13 -112 Q24 -112 18 -72Z', '#F4F1EA', '<path d="M10 -78 Q8 -104 13 -104 Q18 -104 15 -78Z" fill="#F7A8C8" stroke="none"/>'))
    + forme('M-20 -56 Q-20 -80 0 -80 Q20 -80 20 -56 Q20 -34 0 -34 Q-20 -34 -20 -56Z', '#F4F1EA') + yeuxPetits(-58)
    + '<path d="M-4 -48 H4 L0 -44Z" fill="#EC4FA8" stroke-width="2"/><rect x="-4" y="-42" width="8" height="6" rx="1" fill="#fff" stroke-width="2"/>'
    + miroir0(`<ellipse cx="13" cy="-48" rx="5" ry="3" fill="#F08A8A" opacity=".5" stroke="none"/>`),
  hibou: miroir0(forme('M12 -66 L22 -86 L24 -62Z', '#9a6a3c')) + forme('M-24 0 Q-32 -76 0 -80 Q32 -76 24 0Z', '#9a6a3c')
    + '<ellipse cy="-20" rx="15" ry="18" fill="#C9AE85" stroke-width="3"/>' + fin('M-6 -26 L-3 -22 L0 -26 L3 -22 L6 -26 M-6 -14 L-3 -10 L0 -14 L3 -10 L6 -14', '#8a6a3c', 2.5)
    + miroir0(forme('M22 -48 Q36 -28 22 -6Z', '#6b4423') + `<circle cx="11" cy="-56" r="11" fill="#fff" stroke-width="3"/><circle cx="11" cy="-55" r="5.5" fill="${K}" stroke="none"/><circle cx="9" cy="-58" r="2" fill="#fff" stroke="none"/>`
      + '<path d="M4 0 L8 -6 L12 0" fill="none" stroke="#F2B12E" stroke-width="3"/>')
    + '<path d="M-5 -46 L5 -46 L0 -36Z" fill="#F2B12E" stroke-width="2.5"/>',
  licorne: tube('M22 -6 Q44 -12 38 -36', '#EC4FA8', 8) + forme('M-24 0 Q-28 -36 0 -40 Q28 -36 24 0Z', '#fff')
    + miroir0('<path d="M12 -74 L20 -88 L22 -68Z" fill="#fff" stroke-width="3"/>')
    + forme('M-20 -56 Q-20 -80 0 -80 Q20 -80 20 -56 Q20 -34 0 -34 Q-20 -34 -20 -56Z', '#fff')
    + '<circle cx="-12" cy="-78" r="8" fill="#EC4FA8" stroke-width="3"/><circle cx="12" cy="-78" r="8" fill="#8b5cf6" stroke-width="3"/><circle cx="-20" cy="-66" r="7" fill="#8b5cf6" stroke-width="3"/>'
    + '<path d="M-5 -80 L0 -104 L5 -80Z" fill="#F2CE5C" stroke-width="3"/>' + fin('M-3 -88 L3 -92 M-4 -84 L4 -87', '#c9a227', 2) + yeuxPetits(-56)
    + miroir0(`<ellipse cx="13" cy="-46" rx="5" ry="3" fill="#F08A8A" opacity=".55" stroke="none"/>`) + fin('M-4 -42 Q0 -39 4 -42', K, 2.5),
};
// Compagnon qui a grandi : une médaille au cou ; le robot, une antenne qui brille ; le dragon, de grandes ailes (derrière).
const MEDAILLE = '<path d="M-14 -38 Q0 -28 14 -38" fill="none" stroke="#E2403F" stroke-width="4"/><circle cy="-30" r="6" fill="#F2B12E" stroke-width="2.5"/>'
  + '<path d="M0 -33 L1.5 -30 L0 -27 L-1.5 -30Z" fill="#fff" stroke="none"/>';
const GRANDI = {
  robot: '<circle cy="-94" r="13" fill="#fde047" opacity=".55" stroke="none"/><circle cy="-94" r="6" fill="#fde047"/>'
    + fin('M-12 -100 L-18 -106 M12 -100 L18 -106 M0 -108 V-116', '#F2B12E', 3),
  hibou: '<path d="M-14 -44 Q0 -36 14 -44" fill="none" stroke="#E2403F" stroke-width="4"/><circle cy="-38" r="5" fill="#F2B12E" stroke-width="2.5"/>',
};
const GRANDI_DERRIERE = {
  dragon: miroir0(forme('M14 -34 L40 -74 L38 -46 L46 -40 L38 -26 L42 -12Z', '#3AA556', fin('M16 -32 L38 -66 M18 -28 L42 -40', '#2a7a40', 2.5))),
};

// Décors derrière le grand héros (« Mon héros », bilan), même cadre que le héros (300 × 444, sol à 406).
const sapin = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-6" y="-10" width="12" height="20" fill="#7a5230"/>`
  + '<path d="M0 -90 L28 -40 H14 L34 -10 H-34 L-14 -40 H-28Z" fill="#2f8a4a"/><path d="M0 -90 L28 -40 H14 L34 -10 H0Z" fill="#257240"/></g>';
const DECORS = {
  foret: '<rect x="0" y="-24" width="300" height="444" fill="#cdeafc"/><circle cx="246" cy="40" r="26" fill="#fde68a"/>'
    + '<path d="M0 300 Q80 240 160 290 Q230 250 300 280 V420 H0Z" fill="#9fd68a"/>' + sapin(36, 330, 1.2) + sapin(268, 320, 1.1) + sapin(90, 300, 0.8) + sapin(214, 296, 0.75)
    + '<rect x="0" y="380" width="300" height="40" fill="#7cc46a"/>',
  plage: '<rect x="0" y="-24" width="300" height="444" fill="#bfe6ff"/><circle cx="60" cy="50" r="28" fill="#fde047"/>'
    + '<rect x="0" y="250" width="300" height="80" fill="#38a3e0"/><path d="M0 260 q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#fff" stroke-width="4"/>'
    + '<path d="M0 320 Q150 300 300 320 V420 H0Z" fill="#f4d9a0"/>'
    + '<path d="M236 340 V200" stroke="#7a5230" stroke-width="5"/><path d="M186 214 Q236 160 286 214Z" fill="#E2403F"/><path d="M220 214 Q236 160 252 214Z" fill="#fff"/>'
    + '<circle cx="40" cy="380" r="9" fill="#F27B2A"/><circle cx="270" cy="392" r="7" fill="#EC4FA8"/>',
  chateau: '<rect x="0" y="-24" width="300" height="444" fill="#e0e7ff"/>'
    + '<g fill="#a8b0c2" stroke="#6b7388" stroke-width="3"><rect x="40" y="150" width="220" height="190"/><rect x="20" y="100" width="56" height="240"/><rect x="224" y="100" width="56" height="240"/>'
    + '<path d="M20 100 v-14 h12 v14 h10 v-14 h12 v14 h10 v-14 h12 v14Z M224 100 v-14 h12 v14 h10 v-14 h12 v14 h10 v-14 h12 v14Z"/></g>'
    + '<path d="M18 100 L48 50 L78 100Z M222 100 L252 50 L282 100Z" fill="#7F66D6"/><path d="M48 50 V24 M252 50 V24" stroke="#6b7388" stroke-width="3"/>'
    + '<path d="M48 24 L68 30 L48 36Z M252 24 L272 30 L252 36Z" fill="#E2403F"/><rect x="130" y="250" width="40" height="90" rx="20" fill="#7a5230"/>'
    + '<rect x="0" y="340" width="300" height="80" fill="#7cc46a"/>',
  espace: '<rect x="0" y="-24" width="300" height="444" fill="#1e1b4b"/>'
    + [[30, 20], [80, 90], [140, 10], [210, 60], [270, 120], [40, 180], [250, 220], [20, 300], [120, 140], [190, 260]].map(([x, y], i) =>
      `<circle cx="${x}" cy="${y}" r="${i % 3 ? 2 : 3}" fill="#fff"/>`).join('')
    + '<circle cx="232" cy="40" r="26" fill="#f59e0b"/><ellipse cx="232" cy="40" rx="44" ry="9" fill="none" stroke="#fde68a" stroke-width="4"/>'
    + '<circle cx="50" cy="110" r="14" fill="#e5e7eb"/><circle cx="46" cy="106" r="3" fill="#c7cbd3"/>'
    + '<path d="M0 370 Q150 340 300 370 V420 H0Z" fill="#6b7280"/><circle cx="80" cy="390" r="8" fill="#4b5563"/><circle cx="220" cy="384" r="6" fill="#4b5563"/>',
};
export const dessinerDecor = (h) => {
  const d = valeurs(h).decor;
  return d ? `<svg class="decor-heros" xmlns="http://www.w3.org/2000/svg" viewBox="0 ${HAUT_CADRE} 300 ${HAUTEUR_CADRE}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${DECORS[d]}</svg>` : '';
};

// Auras (derrière tout le héros), aux couleurs des flammes étoilée (300 jours) et du soleil (365 jours).
const AURAS = {
  etoilee: '<ellipse cx="150" cy="200" rx="148" ry="216" fill="#1e3a8a" opacity=".22"/><ellipse cx="150" cy="210" rx="118" ry="186" fill="#a5b4fc" opacity=".4"/>'
    + [[30, 60, 1.4], [270, 90, 1.1], [24, 250, 1], [276, 300, 1.5], [60, 380, 0.9], [250, 20, 1], [150, -10, 1.2], [40, 160, 0.7], [262, 200, 0.8]]
      .map(([x, y, k]) => etoilette(x, y, k, '#fde047')).join(''),
  // Rayons posés sur une ellipse (le cadre est plus haut que large).
  soleil: Array.from({ length: 18 }, (_, i) => {
    const pt = (a, k) => `${Math.round(150 + 128 * k * Math.cos(a))} ${Math.round(200 + 196 * k * Math.sin(a))}`;
    const a = (i * 20 * Math.PI) / 180, d = 0.07;
    return `<path d="M${pt(a - d, 1)} L${pt(a, 1.14)} L${pt(a + d, 1)}Z" fill="#fbbf24" opacity=".8"/>`;
  }).join('')
    + '<ellipse cx="150" cy="200" rx="146" ry="212" fill="#fbbf24" opacity=".28"/><ellipse cx="150" cy="208" rx="118" ry="186" fill="#fff7cc" opacity=".6"/>',
};

// Formes du visage (v1.96) : ronde (celle d'avant), ovale (plus étroite, menton plus long), carrée (mâchoire large).
const VISAGES = {
  rond: 'M84 104 C84 54 116 36 150 36 C184 36 216 54 216 104 C216 140 206 162 186 174 C172 182 162 184 150 184 C138 184 128 182 114 174 C94 162 84 140 84 104Z',
  ovale: 'M90 104 C90 52 118 36 150 36 C182 36 210 52 210 104 C210 144 198 170 180 182 C168 189 160 190 150 190 C140 190 132 189 120 182 C102 170 90 144 90 104Z',
  carre: 'M84 100 C84 52 116 36 150 36 C184 36 216 52 216 100 C218 140 214 166 196 176 C182 184 166 184 150 184 C134 184 118 184 104 176 C86 166 82 140 84 100Z',
};
// Le cadre (viewBox) commence 24 plus haut que la tête d'avant, pour la grande taille ; 444 de haut en tout.
const HAUT_CADRE = -24;
const HAUTEUR_CADRE = 444;
const valeurs = (h) => Object.fromEntries(PIECES.map((p) => [p.cle, (p.choix[h[p.cle]] || p.choix[p.defaut ?? 0]).v]));
// Décalage vertical de tout le héros (petite taille : plus bas ; grande : plus haut), pieds toujours au sol.
const decalage = (v) => (v.marche === 'fauteuil' ? 0 : 374 - v.taille);
// Haut du crâne, en part de la hauteur du dessin (couronne de la victoire expert, jeu-boss.js).
export const hautTete = (h) => { // le casque monte plus haut que le crâne
  const v = valeurs(h);
  return ((v.armure.includes('c') ? 14 : 36) + decalage(v) - HAUT_CADRE) / HAUTEUR_CADRE;
};

// Le héros en entier, dans un cadre de 300 × 444 ; `expression` : content, attaque ou aie (cahier §7.12).
export const dessinerHeros = (h, expression = 'content') => dessiner(valeurs(h), expression, chapeauPorte());
// Un personnage décrit dans un chapitre (js/personnage.js : « Lis et dessine », « Habille le personnage ») : les choix par
// défaut, changés par `v` ; ses pièces à lui : echarpe, casquette, chaussettes, veste et barbe (des couleurs). Jamais de chapeau de fête.
export const dessinerPersonnage = (v) => dessiner({ ...valeurs({}), ...v }, 'content', false);
function dessiner(v, expression, avecFete) {
  const { peau: p, coiffure, cheveux: ch, haut, couleur: t } = v;
  const combi = haut === 'combinaison';
  const bas = combi ? 'jean' : v.bas;
  const cb = combi ? t : v.couleurBas;
  const fauteuil = v.marche === 'fauteuil';
  const yb = fauteuil ? 356 : v.taille; // bas des jambes : la taille ne change que la longueur des jambes
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${HAUT_CADRE} 300 ${HAUTEUR_CADRE}" aria-hidden="true" focusable="false">${DEFS}`
    + (AURAS[v.aura] || '')
    + `<ellipse cx="150" cy="406" rx="88" ry="10" fill="#000" opacity=".12"/>`
    + `<g stroke="${K}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 ${decalage(v)})">`;
  if (fauteuil) s += miroir(`<rect x="56" y="262" width="28" height="134" rx="14" fill="#5F5E5A"/><circle cx="70" cy="330" r="8" fill="#B4B2A9"/>`);
  // Corps : élargi ou affiné autour du milieu selon la silhouette ; la tête garde sa taille.
  const stature = (x) => (v.silhouette === 1 ? x : `<g transform="translate(150 0) scale(${v.silhouette} 1) translate(-150 0)">${x}</g>`);
  // Derrière tout, cheveux compris ; groupe `cape` : elle flotte à l'entrée et à la victoire (jeu-boss.js).
  s += stature((AILES[v.ailes] || '') + (v.cape ? `<g class="cape">${cape(v.cape)}</g>` : ''));
  // Chapeau de sorcière (pointe étroite) : les cheveux ne dépassent que sous le bord (pointes, afro).
  const sousChapeau = (x) => (avecFete && feteDuJour === 'halloween' && x
    ? `<defs><clipPath id="hb-sous-chapeau"><rect x="-50" y="96" width="400" height="400"/></clipPath></defs><g clip-path="url(#hb-sous-chapeau)">${x}</g>` : x);
  s += sousChapeau((ARRIERE[coiffure] || (() => ''))(ch));
  let corps = jambesDe(bas, cb, p, yb) + (v.chaussettes ? miroir(forme(`M110 322 H141 V${yb} H110Z`, v.chaussettes, fin('M112 332 H139', ombre(v.chaussettes)))) : '') + chaussures(v.chaussures, v.couleurChaussures, p, yb) + dessusBas(bas, cb);
  if (fauteuil) corps += `<rect x="92" y="282" width="116" height="22" rx="8" fill="#888780"/><rect x="100" y="386" width="100" height="10" rx="5" fill="#888780"/>`;
  // Pose (v1.99) : le bras qui tient un objet ne se pose pas sur la hanche ; avec le bouclier (bras droit), le coucou
  // et le pouce passent à la main gauche, qui est libre.
  const bouclier = v.objet === 'bouclier', tient = v.objet && !bouclier; // épée ou baguette, dans la main gauche
  let [kg, kd] = BRAS_POSE[v.pose];
  if (bouclier && (kd === 'coucou' || kd === 'pouce')) [kg, kd] = [kd, kg];
  if (tient && kg === 'hanche') kg = 'bas';
  if (bouclier && kd === 'hanche') kd = 'bas';
  const qg = POS[kg], qd = POS[kd];
  const denim = v.veste || DENIM, manche = haut === 'veste' ? denim : t, longue = LONGUES.includes(haut);
  const bg = unBras(qg, p, manche, longue, tient), bd = unBras(qd, p, manche, longue, false);
  corps += bg.dessous + aDroite(bd.dessous) + dessinerHaut(haut, t, p, denim);
  const salopette = !combi && (bas === 'salopette' || bas === 'salopetteShort') && haut !== 'robe';
  if (salopette) corps += bavette(cb);
  corps += forme('M139 178 L139 198 Q150 204 161 198 L161 178Z', p, `<path d="M139 182 Q150 194 161 182 L161 190 Q150 198 139 190Z" fill="${ombre(p)}" stroke="none"/>`);
  corps += detailsCol(haut, t);
  const plastron = v.armure.includes('a');
  const metal = METAL[v.armure.endsWith('o') ? 'or' : 'argent'];
  if (plastron) corps += armure(metal);
  if (v.cape) corps += fermoirs;
  corps += bg.dessus + aDroite(bd.dessus); // avant-bras des hanches et du combat, devant le haut et l'armure
  // Objet tenu (`objet`) et son éclat d'étoiles (`eclat`, invisible) : brandis à la victoire (jeu-boss.js).
  // L'objet suit la main : il est placé dans un groupe intérieur (le combat anime les groupes `objet` et `eclat`).
  if (v.objet) {
    const [ex, ey] = ECLAT[v.objet];
    const place = bouclier ? `translate(${300 - qd.h[0]} ${qd.h[1]})` // centre du bouclier : le poing droit, caché derrière
      : `translate(${qg.h[0]} ${qg.h[1]}) rotate(${qg.a + (v.objet === 'baguette' ? -6 : 0)})`;
    const poing = bouclier ? '' : placer(qg, mainDe('poing', p).join(''));
    corps += `<g class="objet"><g transform="${place}">${OBJETS[v.objet]}</g>${poing}</g>`
      + `<g transform="${place}"><g class="eclat" opacity="0" stroke-width="2">`
      + [0, 60, 120, 180, 240, 300].map((a) => etoilette(Math.round(ex + 30 * Math.cos(a * Math.PI / 180)), Math.round(ey + 30 * Math.sin(a * Math.PI / 180)), 0.9, '#FFD54A')).join('') + '</g></g>';
  }
  if (v.motif && !plastron) {
    const [y, k] = salopette ? [264, 0.8] : haut === 'veste' ? [246, 0.7] : haut === 'gilet' ? [252, 0.6] : [240, 1];
    corps += `<g transform="translate(150 ${y}) scale(${k})" stroke-width="4">${MOTIF[v.motif]}</g>`;
  }
  if (v.echarpe) corps += forme('M156 212 L180 208 L184 264 L160 268Z', v.echarpe, fin('M162 256 L182 253', ombre(v.echarpe)))
    + forme('M112 184 Q150 208 188 184 L192 206 Q150 230 108 206Z', v.echarpe);
  s += stature(corps);
  // Tête : oreilles, visage et son ombre, joues, yeux, nez, bouche, cheveux, lunettes, chapeau.
  s += miroir(forme('M90 98 C70 92 64 120 72 132 C78 142 90 140 92 132Z', p) + fin('M80 108 C74 118 78 128 86 130', K, 3));
  // Ombre du visage découpée à sa forme (même id pour la même forme : géométrie identique d'un héros à l'autre).
  s += `<defs><clipPath id="hb-v-${v.contour}"><path d="${VISAGES[v.contour]}"/></clipPath></defs>`
    + forme(VISAGES[v.contour], p, `<path clip-path="url(#hb-v-${v.contour})" d="M188 56 C206 80 210 130 190 160 C178 174 164 180 150 182 C176 182 214 160 216 104 C216 80 204 64 188 56Z" fill="${ombre(p)}" stroke="none"/>`);
  s += joues(v.visage) + yeux(v.yeux, expression, coiffure === 'rasés' ? teinte(p, 0.45) : ch, v.couleurYeux)
    + fin('M146 130 C138 138 142 148 152 147 C158 146 160 141 156 138', K, 3) + (v.barbe ? forme('M88 122 C92 168 116 198 150 198 C184 198 208 168 212 122 C204 146 190 152 176 150 Q150 142 124 150 C110 152 96 146 88 122Z', v.barbe) : '') + BOUCHE[expression];
  s += sousChapeau((AVANT[v.casquette && coiffure === 'courts' ? 'carré' : coiffure] || (() => ''))(ch));
  if (v.lunettes) s += LUNETTES[v.lunettes];
  if (v.casquette) s += casquette(v.casquette); // sans l'épi des cheveux courts, qui la traverserait
  else if (v.armure.includes('c')) s += casque(metal); // le casque remplace ce qui est « sur la tête »
  else if (avecFete) s += `<g class="chapeau-fete">${CHAPEAUX[feteDuJour]}</g>`;
  else if (v.tete) s += TETE[v.tete];
  s += '</g>';
  // Compagnon assis à côté du héros, sur le sol (quelle que soit sa taille).
  // Groupe intérieur `compagnon` : il saute à chaque bonne réponse du combat (jeu-boss.js).
  // Compagnon qui a grandi (100 jours) : plus grand, un peu plus à droite, avec sa surprise (GRANDI).
  const grand = v.grandi && v.compagnon;
  if (v.compagnon) s += `<g stroke="${K}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" transform="translate(${grand ? 248 : 256} 406) scale(${grand ? '-1.4 1.4' : '-1.15 1.15'})">`
    + `<g class="compagnon">${grand ? (GRANDI_DERRIERE[v.compagnon] || '') : ''}${COMPAGNONS[v.compagnon]}${grand ? GRANDI[v.compagnon] || MEDAILLE : ''}</g></g>`; // queue vers le héros
  return s + '</svg>';
}
