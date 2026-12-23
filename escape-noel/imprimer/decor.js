// Décor commun des feuilles à imprimer de l'escape game (P3-P4 et P5-P6) : cadre de Noël, houx des coins,
// flocons du titre, dessins à colorier en bas, cases à remplir. Traits noirs, fond blanc : lisible en noir et blanc.
import { el } from '../../js/outils.js?v=6eb07def';
import { svg } from '../commun.js?v=6eb07def';

// Émojis en couleur à l'impression (2026-12-14) : imprimés comme police, ils sortaient en noir sur l'imprimante.
// Chaque émoji est redessiné dans un petit canvas (une image, toujours en couleur) ; l'émoji reste dans le canvas
// comme texte de secours (lecteurs d'écran, tests qui lisent le texte).
// (?!︎) : un signe voulu en noir (✂︎ des pointillés) reste du texte.
const EMOJI = /\p{Extended_Pictographic}(?!︎)(?:️|⃣|\p{Emoji_Modifier}|‍\p{Extended_Pictographic}️?)*|[\u{1F1E6}-\u{1F1FF}]{2}/gu;
const POLICE = '"Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';
function dessinEmoji(e, parent) {
  const taille = Math.min(512, Math.ceil(parseFloat(getComputedStyle(parent).fontSize) * 1.25 * 4)); // 4 fois : net à l'impression
  const c = el('canvas', { class: 'emoji-couleur', width: taille, height: taille }, e);
  const ctx = c.getContext('2d');
  ctx.font = `${taille / 1.25}px ${POLICE}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(/️/.test(e) ? e : e + '️', taille / 2, taille / 2 + taille * 0.04);
  return c;
}
function colorerEmojis(racine) {
  const vus = [];
  const tw = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT, { acceptNode: (n) => {
    const p = n.parentElement;
    return !p || p.closest('canvas, svg, script, style, title') || !n.data.match(EMOJI) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
  } });
  while (tw.nextNode()) vus.push(tw.currentNode);
  for (const n of vus) {
    const morceaux = [];
    let fin = 0;
    for (const m of n.data.matchAll(EMOJI)) {
      if (m.index > fin) morceaux.push(n.data.slice(fin, m.index));
      morceaux.push(dessinEmoji(m[0], n.parentElement));
      fin = m.index + m[0].length;
    }
    if (fin < n.data.length) morceaux.push(n.data.slice(fin));
    n.replaceWith(...morceaux);
  }
}
new MutationObserver(() => colorerEmojis(document.body)).observe(document.body, { childList: true, subtree: true, characterData: true });

export const TRAIT = '#000';
export const caseVide = (label) => el('span', { class: 'case-noel', role: 'img', 'aria-label': label });
export const feuilleSimple = (...enfants) => el('section', { class: 'feuille-noel' }, ...enfants); // cartes QR et solutions : sans décor
// Feuille des élèves : cadre de Noël, houx dans les coins, et petits dessins à colorier dans la place qui reste en bas (décor ajouté le 2026-12-13).
let numero = 0;
export const feuille = (...enfants) => el('section', { class: 'feuille-noel fete-noel' },
  ...['hg', 'hd', 'bg', 'bd'].map((c) => { const h = houx(); h.classList.add('coin-noel', c); return h; }),
  ...enfants, el('div', { class: 'bas-noel' }, coloriage(numero++)));
export const titre = (texte, nl = true) => el('h1', { lang: nl ? 'nl' : 'fr' }, flocon(), el('span', {}, texte), flocon());
export const fleche = (sens) => svg('0 0 60 40', `<path d="M4 20h40M30 6l16 14-16 14" fill="none" stroke="${TRAIT}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" transform="rotate(${{ rechts: 0, onder: 90, links: 180, boven: 270 }[sens]} 30 20)"/>`, { rechts: 'vers la droite', onder: 'vers le bas', links: 'vers la gauche', boven: 'vers le haut' }[sens]);

// Le houx est tourné pour que ses baies se posent sur le coin du cadre et ses feuilles longent les deux bords.
const houx = () => svg('0 0 60 60', `<g transform="rotate(135 30 30)"><path d="M30 30C22 10 8 14 4 8c2 8-2 12 2 16-4 2-2 8 4 8 2 4 8 4 10 0 4 2 8-2 10-2z" fill="#fff" stroke="${TRAIT}" stroke-width="2.6" stroke-linejoin="round"/><path d="M30 30C50 22 46 8 52 4c-8 2-12-2-16 2-2-4-8-2-8 4-4 2-4 8 0 10-2 4 2 8 2 10z" fill="#fff" stroke="${TRAIT}" stroke-width="2.6" stroke-linejoin="round"/><path d="M30 30 10 14M30 30 46 10" stroke="${TRAIT}" stroke-width="1.6"/><circle cx="31" cy="35" r="5" fill="#fff" stroke="${TRAIT}" stroke-width="2.6"/><circle cx="39" cy="38" r="5" fill="#fff" stroke="${TRAIT}" stroke-width="2.6"/><circle cx="33" cy="44" r="5" fill="#fff" stroke="${TRAIT}" stroke-width="2.6"/></g>`);
const flocon = () => { const f = svg('0 0 24 24', `<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 3.5l3 3 3-3M9 20.5l3-3 3 3M3.5 10l3.5 2-3.5 2M20.5 10 17 12l3.5 2" fill="none" stroke="${TRAIT}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`); f.classList.add('flocon-titre-noel'); return f; };
const C = `fill="#fff" stroke="${TRAIT}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const DECOR = {
  sapin: `<path d="M50 6 74 44H62L84 78H66L90 112H10l24-34H16l22-34H26z" ${C}/><rect x="42" y="112" width="16" height="14" ${C}/><path d="M34 60q16 8 32-4M26 94q24 10 48-4" ${C} fill="none"/><circle cx="44" cy="40" r="4" ${C}/><circle cx="60" cy="72" r="4" ${C}/><circle cx="36" cy="100" r="4" ${C}/><circle cx="68" cy="102" r="4" ${C}/><path d="M50 0l3 6h6l-5 4 2 6-6-4-6 4 2-6-5-4h6z" ${C}/>`,
  cadeau: `<rect x="14" y="58" width="72" height="62" ${C}/><rect x="8" y="42" width="84" height="18" ${C}/><path d="M50 42v78" ${C}/><path d="M50 42C40 22 22 24 28 36c4 6 14 6 22 6zM50 42c10-20 28-18 22-6-4 6-14 6-22 6z" ${C}/><circle cx="30" cy="84" r="5" ${C}/><circle cx="70" cy="100" r="5" ${C}/>`,
  bonhomme: `<circle cx="50" cy="96" r="28" ${C}/><circle cx="50" cy="50" r="20" ${C}/><path d="M30 6h40l-4 20H34z" ${C}/><path d="M24 26h52" ${C}/><circle cx="43" cy="46" r="2.5" fill="${TRAIT}"/><circle cx="57" cy="46" r="2.5" fill="${TRAIT}"/><path d="M50 52l14 4-14 2z" ${C}/><path d="M32 66q18 8 36 0v8q-18 8-36 0z" ${C}/><circle cx="50" cy="88" r="3" fill="${TRAIT}"/><circle cx="50" cy="102" r="3" fill="${TRAIT}"/><path d="M24 86 6 72M76 86l18-14" ${C}/>`,
  etoile: `<path d="M50 14l10 22 24 3-18 16 5 24-21-12-21 12 5-24-18-16 24-3z" ${C}/><circle cx="50" cy="50" r="8" ${C}/>`,
  bougie: `<rect x="36" y="50" width="28" height="64" rx="3" ${C}/><path d="M36 64l28-10M36 82l28-10M36 100l28-10" ${C}/><path d="M50 50v-8" ${C}/><path d="M50 18c8 10 8 20 0 24-8-4-8-14 0-24z" ${C}/><path d="M22 118h56" ${C}/><path d="M24 118q-8-10 4-14M76 118q8-10-4-14" ${C} fill="none"/>`,
  cloche: `<path d="M50 30c-16 0-24 14-24 30v24l-8 12h64l-8-12V60c0-16-8-30-24-30z" ${C}/><circle cx="50" cy="104" r="7" ${C}/><path d="M42 30q8-14 16 0" ${C} fill="none"/><path d="M34 26 22 14l-6 10zM66 26l12-12 6 10z" ${C}/>`,
  boule: `<circle cx="50" cy="74" r="34" ${C}/><rect x="42" y="30" width="16" height="12" ${C}/><path d="M50 30q-8-14 0-20q8 6 0 20" ${C} fill="none"/><path d="M18 66q32 16 64 0M20 88q30 12 60 0" ${C} fill="none"/>`,
};
// Une rangée de 5 dessins, qui change d'une feuille à l'autre.
const NOMS_DECOR = Object.keys(DECOR);
const coloriage = (n) => svg('0 0 560 130', Array.from({ length: 5 }, (_, i) => `<g transform="translate(${i * 112 + 6} 2)">${DECOR[NOMS_DECOR[(n + i * 3) % NOMS_DECOR.length]]}</g>`).join(''));
