// Dessins de Claude pour l'escape game (traits nets, couleurs franches). Provisoires pour les enfants (en attendant Gemini).
import { svg } from './commun.js?v=fc1ef3a3';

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
