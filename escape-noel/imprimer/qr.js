// Code QR écrit à la main : traduction fidèle de classe/qr.py (aucune bibliothèque, aucune requête vers un autre site).
// Mode « octets », correction d'erreurs M, versions 1 à 10. Comparé à qr.py par tests/qr-noel.test.js.

const CORRECTION_M = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
const BLOCS_M = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5];

function modulesBruts(v) {
  let n = (16 * v + 128) * v + 64;
  if (v >= 2) {
    const a = Math.floor(v / 7) + 2;
    n -= (25 * a - 10) * a - 55;
    if (v >= 7) n -= 36;
  }
  return n;
}

function fois(x, y) { // multiplication dans le corps à 256 éléments (polynôme 0x11D)
  let z = 0;
  for (let i = 7; i >= 0; i--) {
    z = (z << 1) ^ ((z >> 7) * 0x11D);
    z ^= ((y >> i) & 1) * x;
  }
  return z;
}

function diviseur(degre) {
  const r = Array(degre - 1).fill(0).concat([1]);
  let racine = 1;
  for (let k = 0; k < degre; k++) {
    for (let j = 0; j < degre; j++) {
      r[j] = fois(r[j], racine);
      if (j + 1 < degre) r[j] ^= r[j + 1];
    }
    racine = fois(racine, 2);
  }
  return r;
}

function correction(donnees, degre) {
  const div = diviseur(degre);
  const r = Array(degre).fill(0);
  for (const b of donnees) {
    const f = b ^ r.shift();
    r.push(0);
    div.forEach((c, i) => { r[i] ^= fois(c, f); });
  }
  return r;
}

function bitsFormat(masque) { // niveau M = 0
  const d = masque;
  let r = d;
  for (let k = 0; k < 10; k++) r = (r << 1) ^ ((r >> 9) * 0x537);
  return ((d << 10) | r) ^ 0x5412;
}

function alignements(v) {
  if (v === 1) return [];
  const a = Math.floor(v / 7) + 2;
  const pas = Math.floor((v * 4 + a * 2 + 1) / (a * 2 - 2)) * 2;
  const r = [6];
  let pos = v * 4 + 17 - 7;
  while (r.length < a) { r.splice(1, 0, pos); pos -= pas; }
  return r;
}

const MASQUES = [
  (x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => (x * y) % 2 + (x * y) % 3 === 0,
  (x, y) => ((x * y) % 2 + (x * y) % 3) % 2 === 0, (x, y) => (((x + y) % 2) + (x * y) % 3) % 2 === 0,
];

// Le code QR de `texte`, en lignes de booléens (vrai = carré noir), sans la marge.
export function matrice(texte, masque = null) {
  const octets = [...new TextEncoder().encode(texte)];
  let v, brut, utiles;
  for (v = 1; v <= 10; v++) {
    brut = Math.floor(modulesBruts(v) / 8);
    utiles = brut - CORRECTION_M[v - 1] * BLOCS_M[v - 1];
    if (octets.length + 2 + (v >= 10 ? 1 : 0) <= utiles) break;
  }
  if (v > 10) throw new Error('texte trop long pour le code QR');
  // Données : mode octets (0100), longueur, octets, fin, remplissage.
  const bits = [0, 1, 0, 0];
  const ajouter = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >> i) & 1); };
  ajouter(octets.length, v >= 10 ? 16 : 8);
  octets.forEach((b) => ajouter(b, 8));
  for (let i = Math.min(4, utiles * 8 - bits.length); i > 0; i--) bits.push(0);
  while (bits.length % 8) bits.push(0);
  const donnees = [];
  for (let i = 0; i < bits.length; i += 8) donnees.push(parseInt(bits.slice(i, i + 8).join(''), 2));
  for (let pad = 0; donnees.length < utiles; pad++) donnees.push(pad % 2 ? 0x11 : 0xEC);
  // Blocs, correction, entrelacement.
  const nb = BLOCS_M[v - 1], deg = CORRECTION_M[v - 1];
  const courts = nb - (brut % nb);
  const longCourt = Math.floor(brut / nb);
  const blocs = [];
  let k = 0;
  for (let i = 0; i < nb; i++) {
    let d = donnees.slice(k, k + longCourt - deg + (i < courts ? 0 : 1));
    k += d.length;
    const e = correction(d, deg);
    if (i < courts) d = d.concat([0]);
    blocs.push(d.concat(e));
  }
  const mots = [];
  for (let i = 0; i < blocs[0].length; i++) blocs.forEach((b, j) => { if (i !== longCourt - deg || j >= courts) mots.push(b[i]); });

  const taille = v * 4 + 17;
  const m = Array.from({ length: taille }, () => Array(taille).fill(false));
  const fonction = Array.from({ length: taille }, () => Array(taille).fill(false));
  const poser = (x, y, noir) => { m[y][x] = noir; fonction[y][x] = true; };

  for (let i = 0; i < taille; i++) { poser(6, i, i % 2 === 0); poser(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [taille - 4, 3], [3, taille - 4]]) {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const x = cx + dx, y = cy + dy, d = Math.max(Math.abs(dx), Math.abs(dy));
        if (x >= 0 && x < taille && y >= 0 && y < taille) poser(x, y, d !== 2 && d !== 4);
      }
    }
  }
  const al = alignements(v), der = al.length - 1;
  al.forEach((ax, i) => al.forEach((ay, j) => {
    if ((i === 0 && j === 0) || (i === 0 && j === der) || (i === der && j === 0)) return;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) poser(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  }));

  const format = (msq) => {
    const f = bitsFormat(msq), bit = (i) => ((f >> i) & 1) === 1;
    for (let i = 0; i < 6; i++) poser(8, i, bit(i));
    poser(8, 7, bit(6)); poser(8, 8, bit(7)); poser(7, 8, bit(8));
    for (let i = 9; i < 15; i++) poser(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) poser(taille - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) poser(8, taille - 15 + i, bit(i));
    poser(8, taille - 8, true);
  };
  format(0); // réserve la place
  if (v >= 7) {
    let r = v;
    for (let n = 0; n < 12; n++) r = (r << 1) ^ ((r >> 11) * 0x1F25);
    const vb = (v << 12) | r;
    for (let i = 0; i < 18; i++) {
      const b = ((vb >> i) & 1) === 1, a = taille - 11 + (i % 3), c = Math.floor(i / 3);
      poser(a, c, b); poser(c, a, b);
    }
  }
  // Données en zigzag, deux colonnes à la fois.
  let i = 0;
  for (let droite = taille - 1; droite >= 1; droite -= 2) {
    if (droite === 6) droite = 5;
    for (let vert = 0; vert < taille; vert++) {
      for (let j = 0; j < 2; j++) {
        const x = droite - j, y = ((droite + 1) & 2) === 0 ? taille - 1 - vert : vert;
        if (!fonction[y][x] && i < mots.length * 8) {
          m[y][x] = ((mots[i >> 3] >> (7 - (i & 7))) & 1) === 1;
          i++;
        }
      }
    }
  }

  const masquer = (msq) => {
    const f = MASQUES[msq];
    for (let y = 0; y < taille; y++) for (let x = 0; x < taille; x++) if (!fonction[y][x] && f(x, y)) m[y][x] = !m[y][x];
  };
  const penalite = () => {
    let p = 0;
    const colonnes = m[0].map((_, x) => m.map((l) => l[x]));
    for (const lignes of [m, colonnes]) {
      for (const ligne of lignes) {
        let suite = 1;
        for (let n = 1; n < ligne.length; n++) {
          suite = ligne[n] === ligne[n - 1] ? suite + 1 : 1;
          p += suite === 5 ? 3 : suite > 5 ? 1 : 0;
        }
      }
    }
    for (let y = 0; y < taille - 1; y++) {
      for (let x = 0; x < taille - 1; x++) {
        if (m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) p += 3;
      }
    }
    const noirs = m.flat().filter(Boolean).length;
    return p + Math.floor(Math.abs(noirs * 20 - taille * taille * 10) / (taille * taille)) * 10;
  };

  if (masque === null) {
    let meilleur = null;
    for (let msq = 0; msq < 8; msq++) {
      masquer(msq); format(msq);
      const p = penalite();
      if (meilleur === null || p < meilleur[0]) meilleur = [p, msq];
      masquer(msq); // annule (le masque s'inverse lui-même)
    }
    masque = meilleur[1];
  }
  masquer(masque);
  format(masque);
  return m;
}

// Le chemin SVG du code, avec une marge de 4 cases (exigée par la norme) : { taille, chemin }.
export function cheminQR(texte) {
  const m = matrice(texte);
  let chemin = '';
  m.forEach((ligne, y) => ligne.forEach((noir, x) => { if (noir) chemin += `M${x + 4} ${y + 4}h1v1h-1z`; }));
  return { taille: m.length + 8, chemin };
}
