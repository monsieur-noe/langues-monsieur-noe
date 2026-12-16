// Escape game de Noël, version P5-P6 « Het grote raadsel van de Kerstman » (tout papier, demandée le 2026-12-13).
// <body data-page="p56-dossiers"> : les 6 dossiers ; « p56-solutions » : la fiche de Meester Noé. Tout vient de ../donnees-p56.js.
import { el } from '../../js/outils.js?v=119da8d7';
import { P56 as P } from '../donnees-p56.js?v=119da8d7';
import { DONNEES as D } from '../donnees.js?v=119da8d7';
import { etoile, svg, ORDRE_ETOILES } from '../commun.js?v=119da8d7';
import { coffre } from '../dessins.js?v=119da8d7';
import { TRAIT, caseVide, feuilleSimple, feuille, titre } from './decor.js?v=119da8d7';

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const NOMS_ETOILES = { groen: 'raadsel 1', geel: 'raadsel 2', rood: 'raadsel 3', blauw: 'raadsel 4', oranje: 'raadsel 5', paars: 'raadsel 6' };
// Image du groupe ou du Père Noël : image Gemini (../images/<id>.png), sinon l'emoji de donnees.js.
function dessin(id) {
  const w = D.woorden[id] || { nl: id, emoji: '🎅' };
  const img = el('img', { src: `../images/${id}.png`, alt: w.nl, class: 'dessin-noel' });
  img.addEventListener('error', () => img.replaceWith(el('span', { class: 'emoji-noel', role: 'img', 'aria-label': w.nl }, w.emoji)), { once: true });
  return img;
}
const emoji = (e, label) => el('span', { class: 'emoji-noel', role: 'img', 'aria-label': label }, e);
const tete = (n, g) => el('div', { class: 'ligne-opdracht-noel' }, n ? el('p', { class: 'opdracht-noel', lang: 'nl' }, `Raadsel ${n}`) : el('span'), el('span', { lang: 'nl' }, g.naam));
const cases = (n, texte, numeros = []) => el('p', { class: 'reponse-papier-noel' }, texte ? el('strong', { lang: 'nl' }, texte) : '',
  ...Array.from({ length: n }, (_, i) => (numeros[i] ? el('span', { class: 'case-noel case-num-p56', role: 'img', 'aria-label': `case numéro ${numeros[i]}` }, el('small', {}, String(numeros[i]))) : caseVide('case à remplir'))));
const ligne = (texte) => el('p', { class: 'ligne-noel ligne-p56' }, el('strong', { lang: 'nl' }, texte), el('span', { class: 'trait-noel' }));
const parole = (texte, qui = 'kerstman') => el('div', { class: 'parole-papier-noel' }, el('span', { class: 'qui-papier-noel' }, dessin(qui)), el('p', { lang: 'nl' }, texte));
const consigne = (texte) => el('p', { class: 'consigne-noel petit-noel' }, texte);
const cesar = (texte, k) => texte.replace(/[A-Z]/g, (c) => ABC[(ABC.indexOf(c) + k) % 26]);

// ---------- Mijn sterrenkaart ----------
const ROLLEN = [{ icoon: '🏃', nl: 'De boodschapper', fr: 'montre la réponse à Meester Noé' }, ...D.rollen.lijst.slice(1)];
// Grand en-tête du groupe (la lettre, 1re feuille, et la sterrenkaart).
const enTete = (g, i) => el('div', { class: 'tete-dossier-noel' }, el('div', { class: 'image-tete-noel' }, dessin(g.beeld)),
  el('div', {}, el('p', { lang: 'nl' }, 'Van de Kerstman'), el('p', { class: 'nom-groupe-noel', lang: 'nl' }, g.naam), el('p', { class: 'petit-noel' }, `Groupe ${i + 1} · P5-P6`)));
function pageSterrenkaart(g, i) {
  return [feuille(enTete(g, i),
  titre('Mijn sterrenkaart'),
  el('div', { class: 'brief-noel' }, el('span', { class: 'nom-noel', lang: 'nl' }, 'brief'), caseVide('case pour le nombre de la lettre')),
  el('div', { class: 'etoiles-noel' }, ...ORDRE_ETOILES.map((n) => el('div', { class: 'etoile-noel' }, etoile(n, false), el('span', { class: 'nom-noel', lang: 'nl' }, n), el('span', { class: 'petit-noel', lang: 'nl' }, NOMS_ETOILES[n]), caseVide(`case pour le chiffre de l'étoile ${n}`)))),
  el('h2', { lang: 'nl' }, 'De rollen'),
  el('ul', { class: 'roles-noel' }, ...ROLLEN.map((r) => el('li', {}, el('span', { class: 'icone-noel', 'aria-hidden': 'true' }, r.icoon), el('strong', { lang: 'nl' }, r.nl), el('span', {}, r.fr)))))];
}

// ---------- Het woordenboek (2 feuilles, mêmes pour tous les groupes) ----------
function pageWoordenboek() {
  const theme = (t) => el('section', { class: 'theme-p56' }, el('h2', { lang: 'nl' }, t.thema),
    el('ul', { class: 'glossaire-p56' }, ...t.woorden.map(([nl, fr, e]) => el('li', {}, el('span', { class: 'emoji-glossaire-p56', 'aria-hidden': 'true' }, e), el('strong', { lang: 'nl' }, nl), el('span', {}, fr)))));
  // Les 4 premiers thèmes sur la première feuille, les autres sur la seconde.
  return [feuille(titre('Het woordenboek (1)'), ...P.woordenboek.slice(0, 4).map(theme)), feuille(titre('Het woordenboek (2)'), ...P.woordenboek.slice(4).map(theme))];
}

// ---------- De brief ----------
function pageBrief(g, i) {
  const v = P.brief.varianten[g.variante];
  return [feuille(enTete(g, i), titre('De brief van de Kerstman'),
    el('div', { class: 'lettre-p56', lang: 'nl' }, ...v.zinnen.map((z) => el('p', {}, z)), el('p', { class: 'signature-p56' }, 'De Kerstman')),
    parole(P.brief.vraag, 'kerstman'), cases(1, 'Getal:'))];
}

// ---------- Raadsel 1 : le message codé ----------
function pageCode(g) {
  const r = P.raadsel1, v = r.varianten[g.variante];
  const ex = r.voorbeeld;
  return [feuille(tete(1, g), titre(r.titel), parole(r.uitleg, 'elf'),
    el('p', { class: 'exemple-noel', lang: 'nl' }, `Voorbeeld met sleutel ${ex.sleutel}: `, el('strong', {}, cesar(ex.bericht, ex.sleutel)), ' → ', el('strong', {}, ex.bericht)),
    el('div', { class: 'alphabet-p56', 'aria-label': 'Alphabet' }, ...ABC.split('').map((c) => el('span', {}, c))),
    el('p', { class: 'sleutel-p56', lang: 'nl' }, el('strong', {}, 'De sleutel: '), v.vraag, ' ', caseVide('case pour la clé')),
    el('div', { class: 'message-p56' }, ...cesar(v.bericht, v.sleutel).split(' ').map((mot) => el('div', { class: 'mot-code-p56' },
      ...mot.split('').map((c) => el('span', {}, el('b', {}, c), caseVide('case pour la lettre')))))))];
}

// ---------- Raadsel 2 : grille de logique à 3 dimensions ----------
function pageLogique(g) {
  const r = P.raadsel2, v = r.varianten[g.variante];
  const vide = (n) => Array.from({ length: n }, () => el('td', {}));
  const th = (t, cls = '') => el('th', { scope: 'col', lang: 'nl', class: cls }, t);
  const grille = el('table', { class: 'logique-p56' },
    el('thead', {}, el('tr', {}, el('td', {}), ...r.landen.map((l) => th(l, 'vertical-p56')), ...r.cadeaus.map((c, k) => th(c, `vertical-p56${k ? '' : ' separe-p56'}`)))),
    el('tbody', {}, ...r.elfen.map((e) => el('tr', {}, el('th', { scope: 'row', lang: 'nl' }, e), ...vide(4), ...vide(4).map((td, k) => { if (!k) td.classList.add('separe-p56'); return td; }))),
      ...r.cadeaus.map((c, k) => el('tr', { class: k ? '' : 'separe-haut-p56' }, el('th', { scope: 'row', lang: 'nl' }, c), ...vide(4), el('td', { class: 'sans-p56', colspan: '4' })))));
  return [feuille(tete(2, g), titre(r.titel),
    el('ol', { class: 'aanwijzingen-papier-noel' }, ...v.aanwijzingen.map((a) => el('li', { lang: 'nl' }, a))),
    el('p', { class: 'consigne-noel legende-noel' }, el('span', { lang: 'nl' }, '✓ = ja'), el('span', { lang: 'nl' }, '✗ = nee')),
    grille, parole(r.vraag, 'kerstman'), ligne('Elf:'), ligne('Cadeau:'))];
}

// ---------- Raadsel 3 : « Wie ben ik? » (devinettes ; remplace les horloges) ----------
// Le dessin de chaque objet vient du woordenboek (même mot, avec ou sans pluriel entre parenthèses).
const EMOJI = new Map(P.woordenboek.flatMap((t) => t.woorden).map(([nl, , e]) => [nl.replace(/ \(.*\)$/, ''), e]));
function pageWieBenIk(g) {
  const r = P.raadsel3, v = r.varianten[g.variante];
  return [feuille(tete(3, g), titre(r.titel), parole(r.uitleg, 'elf'),
    el('div', { class: 'dingen-p56' }, ...v.dingen.map(([l, w]) => el('div', { class: 'ding-p56' }, el('b', { class: 'lettre-ding-p56' }, l), emoji(EMOJI.get(w), w), el('span', { lang: 'nl' }, w)))),
    el('ol', { class: 'zinnen-ding-p56' }, ...v.raadsels.map((z) => el('li', { lang: 'nl' }, el('span', {}, z), caseVide('case pour la lettre')))),
    cases(v.woord.length, 'Woord:'))];
}

// ---------- Raadsel 4 : la carte ----------
function pageKaart(g) {
  const r = P.raadsel4, v = r.varianten[g.variante];
  const pays = new Map(Object.entries(r.landen).map(([n, [a, b]]) => [`${a},${b}`, n]));
  const cellule = (a, b) => {
    if (a === r.start[0] && b === r.start[1]) return el('td', { class: 'pool-p56' }, dessin('slee'), el('span', { lang: 'nl' }, 'Noordpool'));
    const n = pays.get(`${a},${b}`);
    return n ? el('td', { class: 'pays-p56' }, el('span', { lang: 'nl' }, n)) : el('td', { class: 'mer-p56' });
  };
  const rose = svg('0 0 100 100', `<path d="M50 6l8 36-8 8-8-8zM50 94l-8-36 8-8 8 8zM94 50l-36 8-8-8 8-8zM6 50l36-8 8 8-8 8z" fill="#fff" stroke="${TRAIT}" stroke-width="3" stroke-linejoin="round"/>`, 'Rose des vents');
  return [feuille(tete(4, g), titre(r.titel),
    el('div', { class: 'carte-p56' },
      el('table', { class: 'kaart-p56', 'aria-label': 'Carte : 6 rangées, 7 colonnes' }, el('tbody', {}, ...[1, 2, 3, 4, 5, 6].map((a) => el('tr', {}, ...[1, 2, 3, 4, 5, 6, 7].map((b) => cellule(a, b)))))),
      el('div', { class: 'rose-p56', lang: 'nl' }, el('span', {}, 'noorden'), el('div', {}, el('span', {}, 'westen'), rose, el('span', {}, 'oosten')), el('span', {}, 'zuiden'))),
    el('ol', { class: 'etappes-p56', lang: 'nl' }, ...v.etappes.map(([s, n]) => el('li', {}, `Vlieg ${n} ${n === 'een' ? 'vakje' : 'vakjes'} naar het ${s}.`))),
    consigne('Ne comptez pas la case où se trouve le traîneau.'),
    parole(r.vraag, 'kerstman'), ligne('Land:'), ligne('Taal:'))];
}

// ---------- Raadsel 5 : les mots mélangés ----------
function pageLetters(g) {
  const r = P.raadsel5, v = r.varianten[g.variante];
  return [feuille(tete(5, g), titre(r.titel), parole(r.uitleg, 'elf'),
    el('ol', { class: 'anagrammes-p56' }, ...v.woorden.map((w, k) => el('li', {}, el('strong', { class: 'melange-p56' }, w.door.split('').join(' ')),
      cases(w.woord.length, '', Object.fromEntries([[w.plek - 1, k + 1]]))))),
    el('p', { class: 'consigne-noel', lang: 'nl' }, 'Het geheime woord:'), cases(v.antwoord.length, '', Object.fromEntries(v.antwoord.split('').map((_, i) => [i, i + 1]))))];
}

// ---------- Raadsel 6 : les calculs en images ----------
function pageRekenen(g) {
  const r = P.raadsel6, v = r.varianten[g.variante];
  const I = { cadeau: ['🎁', 'het cadeau'], bel: ['🔔', 'de bel'], ster: ['⭐', 'de ster'] };
  const somme = (ids, res) => el('div', { class: 'somme-p56' }, ...ids.flatMap((id, k) => [k ? el('span', { class: 'op-p56' }, '+') : '', el('span', { class: 'objet-p56' }, emoji(...I[id]))]), el('span', { class: 'op-p56' }, '='), el('strong', { class: 'grand-noel' }, res));
  return [feuille(tete(6, g), titre(r.titel),
    somme(['cadeau', 'cadeau', 'cadeau'], v.cadeau * 3), somme(['cadeau', 'bel', 'bel'], v.cadeau + v.bel * 2), somme(['bel', 'ster', 'ster'], v.bel + v.ster * 2),
    el('hr', { class: 'separe-somme-p56' }), somme(['cadeau', 'bel', 'ster', 'ster'], '?'),
    parole(r.vraag, 'kerstman'), cases(v.antwoord.length, ''))];
}

// ---------- De kist ----------
function pageKist(g) {
  const v = P.kist.varianten[g.variante];
  return [feuille(tete(0, g), titre(P.kist.titel), el('div', { class: 'kist-papier-noel' }, coffre(false)),
    el('p', { class: 'consigne-noel' }, '📞 Le téléphone sonne !'), parole(v.bericht, 'kerstman'), cases(4, 'Code:'))];
}

// ---------- Fiche de Meester Noé : solutions (1 feuille) et indices (1 feuille) ----------
export function solution(v) {
  const s = P.sterren[v], ster = (n) => `${n} = ${s[n]}`;
  const r2 = Object.entries(P.raadsel2.varianten[v].oplossing).find(([, [l]]) => l === 'Spanje');
  const r4 = P.raadsel4.varianten[v].land;
  const kist = P.kist.varianten[v];
  return {
    brief: String(P.brief.varianten[v].getal),
    r1: [`${P.raadsel1.varianten[v].bericht} (sleutel ${P.raadsel1.varianten[v].sleutel})`, ster('groen')],
    r2: [`${r2[0]} · ${r2[1][1]}`, ster('geel')],
    r3: [P.raadsel3.varianten[v].woord, ster('rood')],
    r4: [`${r4} · ${P.raadsel4.talen[r4]}`, ster('blauw')],
    r5: [P.raadsel5.varianten[v].antwoord, ster('oranje')],
    r6: [P.raadsel6.varianten[v].antwoord, ster('paars')],
    code: String(P.brief.varianten[v].getal) + kist.sterren.map((n) => s[n]).join(''),
    sterren: kist.sterren.join(', '),
  };
}
function pageSolutions() {
  const sol = P.groupes.map((g) => solution(g.variante));
  const cell = ([a, b]) => el('span', {}, a, el('br'), el('span', { class: 'petit-noel' }, b));
  const lignes = [['De brief', (x) => x.brief], ['1. Geheimschrift', (x) => cell(x.r1)], ['2. Wie gaat waarheen?', (x) => cell(x.r2)],  ['3. Wie ben ik?', (x) => cell(x.r3)],
    ['4. De reis', (x) => cell(x.r4)], ['5. De letters', (x) => cell(x.r5)], ['6. De rekensom', (x) => cell(x.r6)],
    ['De kist', (x) => el('span', {}, el('strong', { class: 'grand-noel' }, x.code), el('br'), el('span', { class: 'petit-noel' }, x.sterren))]];
  const table = el('table', { class: 'solutions-noel' },
    el('thead', {}, el('tr', {}, el('th', { scope: 'col' }, 'Étape'), ...P.groupes.map((g, i) => el('th', { scope: 'col', lang: 'nl' }, `${i + 1}. ${g.naam}`)))),
    el('tbody', {}, ...lignes.map(([t, f]) => el('tr', {}, el('th', { scope: 'row', lang: 'nl' }, t), ...sol.map((x) => el('td', {}, f(x)))))));
  const indices = [['De brief', P.brief], ['1. Geheimschrift', P.raadsel1], ['2. Wie gaat waarheen?', P.raadsel2], ['3. Wie ben ik?', P.raadsel3], ['4. De reis', P.raadsel4], ['5. De letters', P.raadsel5], ['6. De rekensom', P.raadsel6], ['De kist', P.kist]];
  return [feuilleSimple(titre('Solutions P5-P6 (Meester Noé)', false), el('div', { class: 'solutions-groupes-noel' }, table),
    el('p', {}, 'Le groupe vous montre sa réponse. Juste : dites le chiffre de l\'étoile (le groupe l\'écrit sur sa sterrenkaart) et donnez la feuille suivante. Fausse : « Pas encore. Essayez encore ! » Raadsel 2 : vérifiez aussi la grille entière si vous le souhaitez (solution complète ci-dessous).'),
    el('p', { class: 'petit-noel' }, ...P.groupes.flatMap((g, i) => [el('strong', { lang: 'nl' }, `${g.naam} : `), Object.entries(P.raadsel2.varianten[g.variante].oplossing).map(([e, [l, c]]) => `${e} ${l} ${c}`).join(' · '), i < 5 ? el('br') : '']))),
  feuilleSimple(titre('Indices à donner (Meester Noé)', false),
    el('p', {}, 'Les mêmes pour tous les groupes. Donnez le premier indice quand un groupe bloque, puis le second.'),
    el('dl', { class: 'indices-p56' }, ...indices.flatMap(([t, e]) => [el('dt', { lang: 'nl' }, t), ...e.indices.map((x, k) => el('dd', {}, `${k + 1}. ${x}`))])))];
}

// ---------- Les dossiers : 11 feuilles par groupe, dans l'ordre du jeu (la lettre d'abord) ----------
const PAGES_GROUPE = [pageBrief, pageSterrenkaart, pageWoordenboek, pageCode, pageLogique, pageWieBenIk, pageKaart, pageLetters, pageRekenen, pageKist];
const PAGES = {
  'p56-dossiers': () => P.groupes.flatMap((g, i) => PAGES_GROUPE.flatMap((p) => p(g, i))),
  'p56-solutions': pageSolutions,
};
if (document.body.dataset.page in PAGES) {
  const imprimer = el('button', { type: 'button', class: 'bouton-noel' }, el('span', { 'aria-hidden': 'true' }, '🖨️ '), 'Imprimer');
  imprimer.addEventListener('click', () => window.print());
  document.querySelector('main').replaceChildren(el('nav', { class: 'barre-noel' }, el('a', { href: 'index.html', class: 'bouton-noel retour-noel' }, '← Toutes les pages'), imprimer), ...PAGES[document.body.dataset.page]());
}
