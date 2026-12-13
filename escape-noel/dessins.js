// Dessins de Claude pour l'escape game (traits nets, couleurs franches). Provisoires pour les enfants (en attendant Gemini).
import { svg } from './commun.js?v=b86dbdaa';

const TRAIT = '#13203b', PEAU = '#f2c29b';

// Portrait provisoire d'un enfant avec UN seul signe distinctif : bril, muts (bleu), haar (long), sjaal (vert).
export function enfant(kenmerk, naam) {
  const cheveux = kenmerk === 'haar'
    ? `<path d="M48 70c0-40 104-40 104 0v95h-22V85H70v80H48z" fill="#7c4a1e" stroke="${TRAIT}" stroke-width="5" stroke-linejoin="round"/>`
    : `<path d="M54 78c0-38 92-38 92 0-12-10-30-14-46-14s-34 4-46 14z" fill="#3b2412" stroke="${TRAIT}" stroke-width="5" stroke-linejoin="round"/>`;
  const corps = `<path d="M40 200c0-40 26-56 60-56s60 16 60 56z" fill="#e5e7eb" stroke="${TRAIT}" stroke-width="5"/>`;
  const tete = `<circle cx="100" cy="95" r="46" fill="${PEAU}" stroke="${TRAIT}" stroke-width="5"/>`
    + `<circle cx="84" cy="92" r="5" fill="${TRAIT}"/><circle cx="116" cy="92" r="5" fill="${TRAIT}"/>`
    + `<path d="M86 114q14 12 28 0" fill="none" stroke="${TRAIT}" stroke-width="5" stroke-linecap="round"/>`;
  const signe = {
    bril: `<circle cx="84" cy="92" r="15" fill="none" stroke="${TRAIT}" stroke-width="5"/><circle cx="116" cy="92" r="15" fill="none" stroke="${TRAIT}" stroke-width="5"/><path d="M99 92h2M69 90l-15-4M131 90l15-4" stroke="${TRAIT}" stroke-width="5"/>`,
    muts: `<path d="M52 82c0-44 96-44 96 0z" fill="#2563eb" stroke="${TRAIT}" stroke-width="5" stroke-linejoin="round"/><rect x="48" y="74" width="104" height="16" rx="8" fill="#1d4ed8" stroke="${TRAIT}" stroke-width="5"/><circle cx="100" cy="36" r="11" fill="#fff" stroke="${TRAIT}" stroke-width="5"/>`,
    sjaal: `<path d="M62 138q38 18 76 0l4 18q-42 20-84 0z" fill="#16a34a" stroke="${TRAIT}" stroke-width="5" stroke-linejoin="round"/><path d="M118 152l8 36h-20l-4-30z" fill="#16a34a" stroke="${TRAIT}" stroke-width="5" stroke-linejoin="round"/>`,
    haar: '',
  }[kenmerk];
  // Le bonnet cache les cheveux ; l'écharpe passe devant le corps.
  return svg('0 0 200 200', corps + (kenmerk === 'muts' ? '' : cheveux) + tete + signe, naam);
}

// ---------- Énigme 4 : un renne, identique aux autres sauf le nez, l'écharpe et la cloche ----------
const NEUS = { rood: '#dc2626', zwart: '#111827' };
const SJAAL = { groen: '#16a34a', rood: '#dc2626', blauw: '#2563eb' };
const FR = { rood: 'rouge', zwart: 'noir', groen: 'verte', blauw: 'bleue' };
export function renne({ label, neus, sjaal, bel }) {
  const bois = (s) => `<g transform="scale(${s} 1) translate(${s < 0 ? -200 : 0} 0)"><path d="M72 62L52 22M60 42L34 34M55 32L62 8" fill="none" stroke="${TRAIT}" stroke-width="11" stroke-linecap="round"/><path d="M72 62L52 22M60 42L34 34M55 32L62 8" fill="none" stroke="#b45309" stroke-width="5" stroke-linecap="round"/></g>`;
  const oreilles = `<ellipse cx="52" cy="80" rx="20" ry="10" transform="rotate(-25 52 80)" fill="#92400e" stroke="${TRAIT}" stroke-width="5"/><ellipse cx="148" cy="80" rx="20" ry="10" transform="rotate(25 148 80)" fill="#92400e" stroke="${TRAIT}" stroke-width="5"/>`;
  const cou = `<path d="M68 140h64l10 44H58z" fill="#92400e" stroke="${TRAIT}" stroke-width="5" stroke-linejoin="round"/>`;
  const tete = `<ellipse cx="100" cy="100" rx="46" ry="50" fill="#a16207" stroke="${TRAIT}" stroke-width="5"/>`
    + `<ellipse cx="100" cy="134" rx="30" ry="21" fill="#e7c08f" stroke="${TRAIT}" stroke-width="5"/>`
    + `<circle cx="82" cy="92" r="7" fill="${TRAIT}"/><circle cx="118" cy="92" r="7" fill="${TRAIT}"/>`
    + `<circle cx="100" cy="124" r="16" fill="${NEUS[neus]}" stroke="${TRAIT}" stroke-width="5"/><circle cx="94" cy="118" r="4" fill="#fff" opacity=".7"/>`;
  const echarpe = sjaal === 'geen' ? ''
    : `<path d="M54 158q46 22 92 0l4 20q-50 24-100 0z" fill="${SJAAL[sjaal]}" stroke="${TRAIT}" stroke-width="5" stroke-linejoin="round"/><path d="M126 172l12 38h-22l-6-34z" fill="${SJAAL[sjaal]}" stroke="${TRAIT}" stroke-width="5" stroke-linejoin="round"/>`;
  const collier = bel === 'ja' && sjaal === 'geen' ? `<path d="M58 168q42 18 84 0" fill="none" stroke="${TRAIT}" stroke-width="6"/>` : '';
  const cloche = bel === 'ja'
    ? `<path d="M86 210q0-26 14-26t14 26z" fill="#facc15" stroke="${TRAIT}" stroke-width="5" stroke-linejoin="round"/><circle cx="100" cy="212" r="5" fill="${TRAIT}"/>` : '';
  const description = `Renne de la stalle ${label} : nez ${FR[neus]}, ${sjaal === 'geen' ? 'sans écharpe' : `écharpe ${FR[sjaal]}`}, ${bel === 'ja' ? 'avec une cloche' : 'sans cloche'}`;
  return svg('0 0 200 222', bois(1) + bois(-1) + cou + oreilles + tete + echarpe + collier + cloche, description);
}

// ---------- Énigme 6 : le sapin à compter (3 boules rouges ; pièges : étoile rouge, cadeau rouge) ----------
export function sapinBoules() {
  const boule = (x, y, c) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}" stroke="${TRAIT}" stroke-width="4"/><circle cx="${x - 4}" cy="${y - 4}" r="3" fill="#fff" opacity=".7"/>`;
  const R = '#dc2626', V = '#4ade80', B = '#3b82f6';
  return svg('0 0 200 250',
    `<path d="M100 30L150 96H124L166 150H136L182 206H18L64 150H34L76 96H50z" fill="#166534" stroke="${TRAIT}" stroke-width="5" stroke-linejoin="round"/>`
    + `<rect x="88" y="206" width="24" height="22" fill="#92400e" stroke="${TRAIT}" stroke-width="5"/>`
    + `<polygon points="100,6 107,22 124,22 110,32 115,48 100,38 85,48 90,32 76,22 93,22" fill="${R}" stroke="${TRAIT}" stroke-width="4" stroke-linejoin="round"/>`
    + boule(88, 82, R) + boule(118, 128, R) + boule(66, 186, R)
    + boule(104, 70, V) + boule(140, 186, V) + boule(78, 136, B)
    + `<rect x="126" y="206" width="46" height="36" fill="${R}" stroke="${TRAIT}" stroke-width="5"/><path d="M149 206v36M126 222h46" stroke="#facc15" stroke-width="6"/><path d="M149 206q-14-14-18-2q8 4 18 2q14-14 18-2q-8 4-18 2" fill="#facc15" stroke="${TRAIT}" stroke-width="3"/>`,
    'Sapin de Noël décoré, avec une étoile en haut et un cadeau au pied');
}

// ---------- Décor (lettre, victoire, diplôme) : guirlande sous le bandeau et sol enneigé en bas de l'écran ----------
// Guirlande de 1000 de large, étirée en largeur (preserveAspectRatio none) : boules et étoiles le long d'une corde en festons.
export function guirlande() {
  const couleurs = ['#dc2626', '#facc15', '#2563eb', '#16a34a', '#f97316', '#a855f7'];
  let objets = '';
  for (let i = 0; i < 10; i++) {
    const x = 50 + i * 100, y = 34; // bas de chaque feston
    objets += i % 3 === 1
      ? `<g class="breloque-noel"><path d="M${x} ${y - 10}l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#facc15" stroke="${TRAIT}" stroke-width="2.5" stroke-linejoin="round"/></g>`
      : `<g class="breloque-noel"><rect x="${x - 4}" y="${y - 6}" width="8" height="5" fill="#9ca3af" stroke="${TRAIT}" stroke-width="2"/><circle cx="${x}" cy="${y + 8}" r="11" fill="${couleurs[i % 6]}" stroke="${TRAIT}" stroke-width="2.5"/><circle cx="${x - 4}" cy="${y + 4}" r="3" fill="#fff" opacity=".7"/></g>`;
  }
  const corde = Array.from({ length: 10 }, (_, i) => `Q${50 + i * 100} 44 ${100 + i * 100} 4`).join(' ');
  const s = svg('0 0 1000 60', `<path d="M0 4 ${corde}" fill="none" stroke="#166534" stroke-width="6" stroke-linecap="round"/>${objets}`);
  s.setAttribute('preserveAspectRatio', 'xMidYMin meet');
  s.classList.add('guirlande-noel');
  return s;
}
// Collines de neige et petit traîneau vide (sans rennes : la lettre demande justement de les compter).
export function solNeige() {
  const s = svg('0 0 1000 120',
    '<path d="M0 70Q150 20 320 60T640 50T1000 55V120H0z" fill="#e0ecfa" stroke="#bcd3ee" stroke-width="3"/>'
    + '<path d="M0 95Q200 60 420 90T820 80T1000 88V120H0z" fill="#fff" stroke="#d6e4f5" stroke-width="3"/>'
    + `<g transform="translate(70 40)"><path d="M0 30h70q14 0 18-16l8-4" fill="none" stroke="${TRAIT}" stroke-width="4" stroke-linecap="round"/><path d="M8 26V6h46q10 0 10 10v10z" fill="#dc2626" stroke="${TRAIT}" stroke-width="4" stroke-linejoin="round"/><path d="M14 12h36" stroke="#facc15" stroke-width="4"/><rect x="18" y="-6" width="18" height="14" fill="#16a34a" stroke="${TRAIT}" stroke-width="3"/><path d="M27 -6v14" stroke="#facc15" stroke-width="3"/></g>`
    + `<g transform="translate(860 18)"><path d="M30 0 52 34H40L58 60H2L20 34H8z" fill="#166534" stroke="${TRAIT}" stroke-width="4" stroke-linejoin="round"/><rect x="25" y="60" width="10" height="10" fill="#92400e"/></g>`);
  s.setAttribute('preserveAspectRatio', 'xMidYMax slice');
  s.classList.add('sol-neige-noel');
  return s;
}

// ---------- Finale : le coffre (fermé, ou ouvert avec le couvercle qui se lève doucement) ----------
export function coffre(ouvert) {
  const corps = `<rect x="30" y="96" width="180" height="96" rx="8" fill="#92400e" stroke="${TRAIT}" stroke-width="6"/><path d="M30 120h180M30 168h180" stroke="#facc15" stroke-width="8"/>`
    + `<rect x="108" y="122" width="24" height="30" rx="4" fill="#facc15" stroke="${TRAIT}" stroke-width="5"/><circle cx="120" cy="134" r="4" fill="${TRAIT}"/>`;
  const couvercle = `<g class="couvercle-noel"><path d="M30 96V74q0-30 30-30h120q30 0 30 30v22z" fill="#b45309" stroke="${TRAIT}" stroke-width="6" stroke-linejoin="round"/><path d="M60 44v52M180 44v52" stroke="#facc15" stroke-width="8"/></g>`;
  const tresor = ouvert
    ? `<g class="tresor-noel"><rect x="52" y="64" width="40" height="34" fill="#dc2626" stroke="${TRAIT}" stroke-width="5"/><path d="M72 64v34M52 80h40" stroke="#facc15" stroke-width="5"/>`
      + `<rect x="140" y="58" width="44" height="40" fill="#2563eb" stroke="${TRAIT}" stroke-width="5"/><path d="M162 58v40M140 76h44" stroke="#facc15" stroke-width="5"/>`
      + `<polygon points="116,30 122,46 139,46 125,56 130,72 116,62 102,72 107,56 93,46 110,46" fill="#facc15" stroke="${TRAIT}" stroke-width="4" stroke-linejoin="round"/></g>` : '';
  return svg('0 0 240 200', tresor + corps + couvercle, ouvert ? 'Le coffre ouvert, plein de cadeaux' : 'Le coffre fermé par un cadenas');
}
