// Dessins de Claude pour l'escape game (traits nets, couleurs franches). Provisoires pour les enfants (en attendant Gemini).
import { svg } from './commun.js?v=db6e514a';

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
