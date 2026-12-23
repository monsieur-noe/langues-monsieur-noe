// Décor vivant de l'accueil (cahier 7.14, demandé par l'enseignant le 2026-12-23) : la neige, les feuilles, les œufs…
// tombent derrière le contenu, se posent sur le haut des cartes et au bas de l'écran, et s'envolent sous le doigt.
// Inspiré des applications de neige pour Mac : hauteur de neige par colonne, tas qui glisse s'il est trop raide,
// poudre qui tombe quand on secoue (ici : quand on fait défiler vite).
// - Le ciel est un seul canvas fixe ; chaque carte a sa petite bande de neige, posée dans la page : elle défile avec la
//   carte, sans retard, même sur iPhone.
// - Rien ne capte le doigt ; rien si l'appareil demande moins d'animations ; repos après 2 minutes sans toucher l'écran.
const COL = 4; // largeur d'une colonne de neige (px)
const HAUT = 60; // place au-dessus du bord d'une carte ou du bas de l'écran (px)
const VEILLE = 120; // secondes sans toucher avant le repos
const hasard = (a, b) => a + Math.random() * (b - a);
const parmi = (liste) => liste[Math.floor(Math.random() * liste.length)];
const borner = (x, a, b) => Math.max(a, Math.min(b, x));

// Un flocon se pose : petite bosse douce autour de la colonne i. Près de la hauteur permise, il compte de moins en moins.
export function poser(h, i, quantite, plafond) {
  for (let k = -5; k <= 5; k++) {
    const j = i + k;
    if (j >= 0 && j < h.length) h[j] += quantite * Math.exp(-k * k / 6) * Math.max(0, 1 - h[j] / plafond);
  }
}

// Tas trop raide : la neige glisse vers la colonne voisine. La quantité totale ne change pas.
export function tasser(h, pente = 2.6) {
  for (let i = 0; i < h.length - 1; i++) {
    const d = h[i] - h[i + 1];
    const exces = Math.abs(d) - pente;
    const m = d * 0.04 + (exces > 0 ? Math.sign(d) * exces * 0.3 : 0);
    h[i] -= m;
    h[i + 1] += m;
  }
}

// ---------- Dessins ----------
// Le site interdit les images fabriquées (politique de sécurité) : on repeint les petits dessins SVG forme par forme.
function peindre(ctx, noeud, herite = {}) {
  for (const e of noeud.children) {
    const a = { ...herite };
    for (const { name, value } of e.attributes) a[name] = value;
    if (e.tagName === 'g') { peindre(ctx, e, a); continue; }
    const n = (nom) => Number(a[nom] || 0);
    let p;
    if (e.tagName === 'path') p = new Path2D(a.d);
    else {
      p = new Path2D();
      if (e.tagName === 'rect') p.rect(n('x'), n('y'), n('width'), n('height'));
      else p.ellipse(n('cx'), n('cy'), n('r') || n('rx'), n('r') || n('ry'), 0, 0, 7);
    }
    ctx.save();
    const [angle, cx = 0, cy = 0] = (a.transform?.match(/-?[\d.]+/g) || [0]).map(Number); // seulement rotate(…)
    ctx.translate(cx, cy);
    ctx.rotate(angle * Math.PI / 180);
    ctx.translate(-cx, -cy);
    ctx.lineWidth = n('stroke-width') || 1;
    ctx.lineCap = a['stroke-linecap'] || 'butt';
    ctx.lineJoin = a['stroke-linejoin'] || 'miter';
    if (a.fill !== 'none') { ctx.globalAlpha = Number(a['fill-opacity'] || 1); ctx.fillStyle = a.fill || '#000'; ctx.fill(p); ctx.globalAlpha = 1; }
    if (a.stroke) { ctx.strokeStyle = a.stroke; ctx.stroke(p); }
    ctx.restore();
  }
}

function toile(l, h, dpr) {
  const cv = document.createElement('canvas');
  const ctx = cv.getContext('2d');
  cv.width = Math.ceil(l * dpr);
  cv.height = Math.ceil(h * dpr);
  ctx.scale(dpr, dpr);
  return { cv, ctx };
}

// Flocons : un point doux (loin), un cristal à six branches (près).
function peindreFlocon(ctx, s, cristal) {
  ctx.translate(s / 2, s / 2);
  if (!cristal) {
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, s / 2);
    g.addColorStop(0, '#9cc0ee');
    g.addColorStop(0.5, '#adcbf1');
    g.addColorStop(1, 'rgb(173 203 241 / 0)');
    ctx.fillStyle = g;
    ctx.fillRect(-s / 2, -s / 2, s, s);
    return;
  }
  const r = s * 0.46;
  ctx.strokeStyle = '#7fade6';
  ctx.lineWidth = Math.max(1.1, s / 13);
  ctx.lineCap = 'round';
  for (let k = 0; k < 6; k++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(0, -r);
    ctx.moveTo(-r * 0.27, -r * 0.88); ctx.lineTo(0, -r * 0.6); ctx.lineTo(r * 0.27, -r * 0.88);
    ctx.stroke();
  }
}

// ---------- Le décor ----------
let actif = null;

// theme : ce qui tombe, vole ou pousse (THEMES[…].decor, js/saisons.js). null : enlève le décor.
// motifs : petits dessins SVG par nom. rebords : false = le ciel seulement (escape game de Noël, qui a son propre sol).
export function decor(theme, motifs = {}, rebords = true) {
  if (!theme || matchMedia('(prefers-reduced-motion: reduce)').matches) { actif?.arreter(); actif = null; return; }
  actif ??= lancer(theme, motifs, rebords);
}

function lancer(theme, motifs, rebords) {
  // Ce qui forme un tas lisse : la neige, ou le sable en été (sans flocons ; en bas de l'écran, c'est la mer).
  const tas = theme.neige ? { clair: '#ffffff', moyen: '#f4f9ff', fonce: '#c3d9f4', trait: '#a9c8ec', grain: '#a5c6ee' }
    : theme.sable && { clair: '#fdeec2', moyen: '#f8dfa0', fonce: '#e9c46f', trait: '#d9ae52', grain: '#e3bb62' };
  const zone = document.createElement('div');
  zone.className = 'decor';
  zone.setAttribute('aria-hidden', 'true');
  const ciel = document.createElement('canvas');
  ciel.className = 'decor-ciel';
  zone.append(ciel);
  document.body.append(zone);
  const ctx = ciel.getContext('2d');
  const fin = new AbortController();

  let L = 0, H = 0, dpr = 1; // écran
  let bords = []; // cartes sur lesquelles on se pose, et le bas de l'écran (sol)
  let sol = null;
  let parts = []; // tout ce qui bouge
  let t = 0, avant = 0, image = 0, trame = 0, moyenne = 0.016, prochaineMesure = 0;
  let defile = scrollY, touche = 0, prochainFeu = 1.5, prochainPassage = 2.5, prochaineChute = 8;
  const doigt = { x: 0, y: 0, vx: 0, vy: 0, t: -9 };

  // Dessins préparés une fois par taille, puis simplement recopiés.
  const prets = new Map();
  function sprite(nom, taille) {
    const s = Math.ceil(taille / 4) * 4;
    const cle = `${nom} ${s}`;
    if (!prets.has(cle)) {
      const { l = 24, h = 24, svg = motifs[nom] } = motifs[nom]?.svg ? motifs[nom] : {};
      const c = toile(s, s * h / l, 2);
      if (nom === 'point' || nom === 'cristal') peindreFlocon(c.ctx, s, nom === 'cristal');
      else {
        c.ctx.scale(s / l, s / l);
        peindre(c.ctx, new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${svg}</svg>`, 'image/svg+xml').documentElement);
      }
      prets.set(cle, c.cv);
    }
    return prets.get(cle);
  }
  function tamponner(c, nom, s, x, y, angle = 0, ex = 1, ey = 1) {
    const img = sprite(nom, s);
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(ex, ey);
    const h = s * img.height / img.width;
    c.drawImage(img, -s / 2, -h / 2, s, h);
    c.restore();
  }

  // ---------- Rebords ----------
  const haut = (b) => (b === sol ? H : b.y - scrollY); // hauteur du bord à l'écran
  const colonne = (b, x) => borner(Math.floor((x - b.x) / COL), 0, b.h.length - 1);
  const arrondi = (b, x) => { const d = Math.min(x, b.l - x); return d < b.r ? b.r - Math.sqrt(b.r ** 2 - (b.r - Math.max(0, d)) ** 2) : 0; };
  const surface = (b, x) => haut(b) + arrondi(b, x - b.x) - b.h[colonne(b, x)];

  function creerBord(element, x, y, l, r, libre) {
    const n = Math.ceil(l / COL) + 1;
    const c = toile(l, HAUT + r + 4, Math.min(devicePixelRatio || 1, 2));
    c.cv.className = element ? 'decor-bord' : 'decor-sol';
    c.cv.style.width = `${l}px`;
    c.cv.style.height = `${HAUT + r + 4}px`;
    const b = { element, x, y, l, r, libre, ...c, h: new Float32Array(n), plafond: new Float32Array(n), v: new Float32Array(n), objets: [], brins: [], pousse: 0, sale: true };
    const max = element ? borner(libre - 2, 10, theme.sable ? 11 : 22) : 34;
    const phase = hasard(0, 9);
    for (let i = 0; i < n; i++) {
      const bord = Math.min(i, n - 1 - i) * COL;
      const dune = 0.72 + 0.18 * Math.sin(i * 0.09 + phase) + 0.1 * Math.sin(i * 0.23 + phase * 3);
      b.plafond[i] = max * dune * (element ? Math.sqrt(Math.min(1, (bord + 1) / 18)) : 1);
      if (tas) b.h[i] = b.plafond[i] * (theme.sable ? 0.9 : 0.5);
    }
    b.max = max;
    if (theme.herbe) {
      for (let px = 2; px < l - 2; px += hasard(2.5, 6)) {
        b.brins.push({ x: px, h: element ? hasard(4, 10) : hasard(12, 30), p: hasard(-0.35, 0.35), c: parmi(['#4d9f4a', '#6fbf5a', '#8fce6b']), fleur: theme.fleurs && Math.random() < (element ? 0.05 : 0.12) && parmi(['#f9a8d4', '#fde047', '#ffffff', '#c4b5fd']), pli: 0 });
      }
    }
    // Coquillages posés d'avance sur le sable, s'il y a la place de les voir.
    if (theme.semis && element && libre > 20) {
      for (let k = Math.round(l / 150); k > 0; k--) {
        const o = { genre: 'objet', nom: parmi(theme.semis), s: hasard(19, 25), x: hasard(24, l - 24), a: hasard(-0.6, 0.6) };
        b.objets.push(o);
        empiler(b, o);
      }
    }
    zone.append(c.cv);
    return b;
  }

  // Les cartes et encadrés de la page qui ont un vrai bord : retrouvés chaque seconde et dès que la page change de taille.
  function mesurer() {
    prochaineMesure = performance.now() + 1000;
    if (!rebords) return;
    const trouves = [...document.querySelectorAll('.corps > *, .corps > .liste > li > *')].filter((e) => {
      const s = getComputedStyle(e);
      return e.offsetHeight > 30 && parseFloat(s.borderTopWidth) > 0 && !/, 0\)$/.test(s.borderTopColor);
    });
    let bas = 0; // bas de l'encadré précédent : place libre au-dessus de celui-ci
    const garde = trouves.map((e) => {
      const r = e.getBoundingClientRect();
      const y = r.top + scrollY;
      const libre = y - bas;
      bas = r.bottom + scrollY;
      let b = bords.find((x) => x.element === e);
      if (b && Math.abs(b.l - r.width) > 6) { b.cv.remove(); b = null; } // carte touchée (un peu réduite) : on garde
      if (b) { b.x = r.left; b.y = y; } else b = creerBord(e, r.left, y, r.width, Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, 24), libre);
      b.cv.style.transform = `translate(${b.x}px, ${y - HAUT}px)`;
      return b;
    });
    for (const b of bords) if (b !== sol && !garde.includes(b)) b.cv.remove();
    bords = [...garde, sol];
  }

  // Dessins posés d'avance au bas de l'écran (sapins, citrouilles…), bien répartis ; le doigt ne les enlève pas.
  function garnirSol() {
    const n = Math.max(2, Math.round(L / 170));
    for (let k = 0; k < n; k++) {
      const s = hasard(34, 48);
      sol.objets.push({ fixe: true, nom: theme.poses[k % theme.poses.length], s, x: (k + hasard(0.25, 0.75)) * L / n, y: 0, a: hasard(-0.12, 0.12) });
    }
  }

  // Un objet se pose : il cherche le creux le plus proche, puis fait monter le tas.
  function empiler(b, o) {
    if (tas || o.fixe) { o.y = o.fixe ? 0 : b.h[borner(Math.round(o.x / COL), 0, b.h.length - 1)] - 4; return; }
    const h = (x) => b.h[borner(Math.round(x / COL), 0, b.h.length - 1)];
    o.x = [o.x, o.x - o.s * 0.5, o.x + o.s * 0.5].filter((x) => x > o.s * 0.3 && x < b.l - o.s * 0.3).sort((x, z) => h(x) - h(z))[0] ?? o.x;
    o.y = h(o.x);
    const c = Math.round(o.x / COL), rayon = Math.ceil(o.s * 0.5 / COL);
    for (let k = -rayon; k <= rayon; k++) if (c + k >= 0 && c + k < b.h.length) b.h[c + k] = Math.max(b.h[c + k], o.y + o.s * 0.42 * Math.cos(k / rayon * 1.3));
  }
  const complet = (b, s) => b.objets.length >= b.l / (s * (b === sol ? 0.42 : 0.9));

  function peindreBord(b) {
    const c = b.ctx;
    b.sale = false;
    c.clearRect(0, 0, b.l, HAUT + b.r + 4);
    if (theme.mer && b === sol) return peindreMer(b);
    for (const o of b.objets) tamponner(c, o.nom, o.s, o.x, HAUT + arrondi(b, o.x) - o.y - o.s * 0.4, o.a, 1, o.plat || 1);
    if (theme.herbe) {
      c.lineCap = 'round';
      for (const g of b.brins) {
        const y = HAUT + arrondi(b, g.x) + 2;
        const h = g.h * b.pousse;
        const pente = g.p + g.pli + (b === sol ? Math.sin(t * 1.1 + g.x * 0.03) * 0.13 : 0);
        c.strokeStyle = g.c;
        c.lineWidth = b === sol ? 2.6 : 2;
        c.beginPath();
        c.moveTo(g.x, y);
        c.quadraticCurveTo(g.x, y - h * 0.6, g.x + pente * h, y - h);
        c.stroke();
        if (g.fleur && b.pousse > 0.7) {
          const r = (b === sol ? 3.4 : 2.4) * (b.pousse - 0.7) / 0.3;
          c.fillStyle = g.fleur;
          c.strokeStyle = '#be7fa3';
          c.lineWidth = 0.8;
          c.beginPath(); c.arc(g.x + pente * h, y - h, r, 0, 7); c.fill(); c.stroke();
          c.fillStyle = '#f59e0b';
          c.beginPath(); c.arc(g.x + pente * h, y - h, r * 0.4, 0, 7); c.fill();
        }
      }
    }
    if (tas) {
      const n = b.h.length;
      const y = (i) => HAUT + arrondi(b, i * COL) - b.h[i];
      const crete = () => { // courbe douce qui passe par le milieu des colonnes
        c.moveTo(0, y(0));
        for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(i * COL, y(i), (i + 0.5) * COL, (y(i) + y(i + 1)) / 2);
        c.lineTo(b.l, y(n - 1));
      };
      c.beginPath();
      crete();
      for (let i = n - 1; i >= 0; i--) c.lineTo(Math.min(i * COL, b.l), HAUT + arrondi(b, i * COL) + 3);
      const g = c.createLinearGradient(0, HAUT - b.max, 0, HAUT + 4);
      g.addColorStop(0, tas.clair);
      g.addColorStop(0.55, tas.moyen);
      g.addColorStop(1, tas.fonce);
      c.fillStyle = g;
      c.fill();
      c.beginPath();
      crete();
      c.strokeStyle = tas.trait;
      c.lineWidth = 1.4;
      c.stroke();
    }
  }

  function peindreMer(b) {
    const c = b.ctx;
    for (const [couleur, base, pas, vitesse, part] of [['#c5e8fb', 27, 0.045, 0.7, 0.5], ['#93d3f5', 19, 0.06, -0.9, 1]]) {
      c.beginPath();
      c.moveTo(0, HAUT + 4);
      for (let i = 0; i < b.h.length; i++) c.lineTo(i * COL, HAUT - base - b.h[i] * part - Math.sin(i * pas + t * vitesse) * 3);
      c.lineTo(b.l, HAUT + 4);
      c.fillStyle = couleur;
      c.fill();
    }
  }

  // ---------- Ce qui bouge ----------
  function naitre(p, partout = false) {
    const g = p.genre;
    Object.assign(p, { x: hasard(-20, L + 20), y: partout ? hasard(-20, H) : hasard(-60, -20), vx: 0, vy: 0, a: hasard(0, 6.3), va: hasard(-1, 1), ph: hasard(0, 6.3), sur: null, attente: 0 });
    if (g === 'flocon') {
      p.z = Math.random() ** 1.7;
      p.nom = p.z > 0.55 ? 'cristal' : 'point';
      p.s = p.z > 0.55 ? 9 + p.z * 10 : 5 + p.z * 9;
      p.chute = 20 + p.z * 46;
    } else if (g === 'plane') {
      p.nom = parmi(theme.plane);
      p.s = hasard(0.75, 1.15) * (theme.taille || 20);
      p.z = hasard(0.3, 1);
      p.chute = hasard(34, 62);
    } else if (g === 'objet') {
      p.nom = parmi(theme.objets);
      p.s = hasard(22, 28);
      p.z = 1;
      p.y = -40;
      p.va = hasard(-3, 3);
      p.vx = hasard(-25, 25);
      p.attente = hasard(partout ? 0.3 : 3, partout ? 9 : 16);
    } else if (g === 'monte') {
      p.nom = parmi(theme.monte);
      p.z = Math.random();
      p.s = p.nom === 'bulle' ? 10 + p.z * 24 : 34 + p.z * 14;
      p.y = partout ? hasard(0, H) : H + 20;
      p.chute = -(22 + p.z * 34);
      p.a = 0;
    } else if (g === 'chauve') {
      const s = Math.random() < 0.5 ? 1 : -1;
      p.nom = 'chauve-souris';
      p.z = Math.random();
      p.s = 18 + p.z * 20;
      p.sens = s * hasard(45, 105);
      p.x = partout ? hasard(0, L) : s > 0 ? -40 : L + 40;
      p.y = hasard(60, H * 0.85);
      p.a = 0;
    }
    return p;
  }
  // Poudre de neige, éclat de bulle, étincelle : vit peu de temps, puis s'efface.
  function eclat(x, y, vx, vy, couleur, s = hasard(1.4, 3.2), vie = hasard(0.5, 1), g = 380, frein = 0.6) {
    if (parts.length < 320) parts.push({ genre: 'eclat', x, y, vx, vy, couleur, s, vie, age: 0, g, frein });
  }
  function eclater(p) {
    const couleurs = p.nom === 'bulle' ? ['#7cc7f0', '#bfe6fb'] : ['#ef4444', '#facc15', '#3b82f6', '#22c55e'];
    for (let k = 0; k < 10; k++) eclat(p.x, p.y, Math.cos(k * 0.63) * hasard(50, 110), Math.sin(k * 0.63) * hasard(50, 110), parmi(couleurs));
    naitre(p);
  }

  // Enlève ce qui est posé autour de x : une partie s'envole, une partie fait un petit tas à côté.
  function balayer(b, x, rayon, vx, vy) {
    if (tas) {
      const c = colonne(b, x), n = Math.ceil(rayon / COL);
      let pris = 0;
      for (let k = -n; k <= n; k++) {
        const i = c + k;
        if (i < 0 || i >= b.h.length) continue;
        const m = b.h[i] * 0.75 * (1 - (k / (n + 1)) ** 2);
        b.h[i] -= m;
        pris += m;
      }
      if (pris < 2) return;
      poser(b.h, c + Math.sign(vx) * (n + 3), Math.min(6, pris * 0.08), b.max * 1.3);
      for (let k = Math.min(9, pris / 4); k > 0; k--) eclat(x + hasard(-rayon, rayon), haut(b) - hasard(2, 12), vx * hasard(0.2, 0.6) + hasard(-40, 40), vy + hasard(-90, 10), tas.grain);
    }
    const reste = b.objets.filter((o) => o.fixe || Math.abs(b.x + o.x - x) > rayon + o.s * 0.2);
    if (reste.length < b.objets.length) {
      for (const o of b.objets) {
        if (reste.includes(o)) continue;
        parts.push({ ...naitre({ genre: o.genre }), nom: o.nom, s: o.s, a: o.a, x: b.x + o.x, y: haut(b) - o.y - o.s, vx: vx * 0.5 + hasard(-70, 70), vy: hasard(-190, -90), va: hasard(-5, 5), attente: 0, bis: true });
      }
      b.objets = reste;
      if (!tas) { b.h.fill(0); for (const o of reste) empiler(b, o); }
    }
    b.sale = true;
  }

  const visible = (b) => haut(b) > -10 && haut(b) < H + HAUT;

  // Le doigt (ou la souris) : souffle sur ce qui vole, balaie ce qui est posé, fait éclater les bulles.
  function toucher(x, y, debut) {
    const dt = Math.max(0.008, t - doigt.t);
    if (debut || dt > 0.25) Object.assign(doigt, { vx: 0, vy: 0 });
    else Object.assign(doigt, { vx: borner((x - doigt.x) / dt, -500, 500), vy: borner((y - doigt.y) / dt, -500, 500) });
    Object.assign(doigt, { x, y, t });
    for (const b of bords) {
      if (x < b.x - 10 || x > b.x + b.l + 10) continue;
      const d = y - haut(b);
      if (theme.mer && b === sol) { if (d > -60) b.v[colonne(b, x)] -= 90; continue; }
      if (d > -b.max - 22 && d < 12) balayer(b, x, 17, doigt.vx, 0);
      if (b === sol && d > -60) for (const g of b.brins) if (Math.abs(g.x - x) < 34) g.pli = borner(g.pli + (doigt.vx || (g.x - x) * 6) / 900, -0.9, 0.9);
    }
    for (const p of parts) if (p.genre === 'monte' && Math.hypot(p.x - x, p.y - y) < p.s * 0.5 + 10) eclater(p);
  }

  function avancer(p, dt) {
    if (p.genre === 'eclat') {
      p.age += dt;
      p.vy += p.g * dt;
      p.vx *= 1 - p.frein * dt;
      p.vy *= 1 - p.frein * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      return p.age < p.vie;
    }
    if (p.attente > 0) { p.attente -= dt; return true; }
    p.ph += dt * (p.genre === 'plane' ? 2.1 : 1);
    const vent = 9 * Math.sin(t * 0.13) + 7 * Math.sin(t * 0.41 + 1) + 16 * Math.max(0, Math.sin(t * 0.09 + p.y * 0.002)) ** 6;
    const pied = p.s * 0.4;
    const y0 = p.y + pied;
    const proche = t - doigt.t < 0.2 && Math.hypot(p.x - doigt.x, p.y - doigt.y);
    if (proche !== false && proche < 80) {
      const f = 1 - proche / 80;
      p.vx += (doigt.vx * 0.12 + (p.x - doigt.x) * 2.2) * f;
      p.vy += (doigt.vy * 0.08 + (p.y - doigt.y) * 1.4) * f;
    }
    if (p.genre === 'objet') {
      p.vy += 560 * dt;
      p.a += p.va * dt;
    } else {
      // Revient doucement à son allure naturelle après un coup de vent ou de doigt.
      const vx = p.genre === 'chauve' ? p.sens : vent * (0.5 + (p.z || 0)) + Math.sin(p.ph) * (p.genre === 'plane' ? 42 : 9);
      const vy = p.genre === 'chauve' ? Math.sin(p.ph * 1.7) * 34 : p.genre === 'plane' ? p.chute * (1 + 0.45 * Math.cos(p.ph * 2)) : p.chute;
      const k = Math.min(1, dt * 2.4);
      p.vx += (vx - p.vx) * k;
      p.vy += (vy - p.vy) * k;
      if (p.genre === 'plane') p.a = Math.sin(p.ph) * 0.8 + p.va * p.ph * 0.3;
      else if (p.genre === 'flocon') p.a += p.va * dt * 0.6;
      else if (p.genre === 'monte') p.a = Math.sin(p.ph) * 0.09;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;

    // Rencontre avec une carte ou le bas de l'écran.
    if (rebords && p.vy > 0 && (p.genre === 'flocon' || p.genre === 'plane' || p.genre === 'objet')) {
      if (p.sur && (p.x < p.sur.x || p.x > p.sur.x + p.sur.l)) p.sur = null; // roulé hors de la carte : il continue de tomber
      for (const b of bords) {
        if (p.x < b.x + 3 || p.x > b.x + b.l - 3) continue;
        if (theme.mer && b === sol) continue; // tombe à l'eau
        const s = surface(b, p.x);
        if (y0 > s + 1 || p.y + pied < s) continue;
        const flocon = p.genre === 'flocon';
        // Une partie passe derrière les cartes du haut, pour que celles du bas en aient aussi.
        if (b !== sol && p.sur !== b && (Math.random() > 0.45 || (!flocon && b.libre < p.s))) continue;
        if (!flocon && complet(b, p.s)) continue;
        if (flocon) {
          poser(b.h, colonne(b, p.x), 0.5 + p.s * 0.09, b.plafond[colonne(b, p.x)] * 1.15);
          b.sale = true;
          return veille() ? false : naitre(p);
        }
        if (p.genre === 'objet' && p.vy > 95) { // rebondit, puis roule un peu
          p.y = s - pied;
          p.vy *= -0.36;
          p.vx = p.vx * 0.7 + hasard(-22, 22);
          p.va = p.vx / 9;
          p.sur = b;
          if (tas) poser(b.h, colonne(b, p.x), -2, 99);
          return true;
        }
        const o = { genre: p.genre, nom: p.nom, s: p.s, x: p.x - b.x, a: p.a, plat: p.genre === 'plane' ? 0.75 : 1 };
        b.objets.push(o);
        empiler(b, o);
        b.sale = true;
        return p.bis || veille() ? false : naitre(p);
      }
    }
    if (p.y > H + 60 || (p.genre === 'monte' && p.y < -60) || p.x < -70 || p.x > L + 70) return p.bis || veille() ? false : naitre(p);
    return true;
  }

  function dessinerPart(p) {
    if (p.genre === 'eclat') {
      ctx.globalAlpha = Math.max(0, 1 - (p.age / p.vie) ** 2);
      ctx.fillStyle = p.couleur;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.s, 0, 7);
      ctx.fill();
      ctx.globalAlpha = 1;
    } else if (!(p.attente > 0)) {
      if (p.genre === 'flocon') ctx.globalAlpha = 0.55 + p.z * 0.45;
      const plie = p.genre === 'chauve' ? 0.72 + 0.28 * Math.sin(t * (9 + p.z * 3) + p.ph) : p.genre === 'plane' ? 0.35 + 0.65 * Math.abs(Math.cos(p.ph * 0.8 + p.va)) : 1;
      if (p.genre === 'chauve') tamponner(ctx, p.nom, p.s, p.x, p.y, 0, plie, 1);
      else tamponner(ctx, p.nom, p.s, p.x, p.y, p.a, 1, plie);
      ctx.globalAlpha = 1;
    }
  }

  // ---------- Événements rares ----------
  // Place libre entre l'en-tête et la première carte : là où l'on voit passer le traîneau et le feu d'artifice.
  const premier = () => bords.find((b) => b !== sol && b.libre > 60 && haut(b) > 130);
  let passage = null;
  function surprises(dt) {
    if (theme.feux && t > prochainFeu && !veille()) {
      prochainFeu = t + hasard(2.5, 5);
      const b = premier();
      const x = hasard(L * 0.15, L * 0.85), y = b && Math.random() < 0.7 ? haut(b) - hasard(30, 90) : hasard(H * 0.12, H * 0.6);
      const couleurs = parmi([['#f59e0b', '#fcd34d'], ['#ec4899', '#f9a8d4'], ['#3b82f6', '#93c5fd'], ['#10b981', '#6ee7b7'], ['#8b5cf6', '#c4b5fd']]);
      for (let k = 0; k < 34; k++) { const a = k * 0.185 * 2, v = k % 2 ? hasard(105, 135) : hasard(50, 75); eclat(x, y, Math.cos(a) * v, Math.sin(a) * v, couleurs[k % 2], hasard(1.8, 3), hasard(1.3, 1.9), 45, 1.5); }
    }
    if (theme.passage && !passage && t > prochainPassage && !veille()) {
      const b = premier();
      passage = { x: -90, y: b ? haut(b) - 48 : H * 0.3 };
    }
    if (passage) {
      passage.x += 85 * dt;
      const y = passage.y + Math.sin(passage.x * 0.02) * 9;
      const pente = Math.cos(passage.x * 0.02) * 0.1;
      if (Math.random() < 0.5) eclat(passage.x - 62, y + hasard(0, 12), hasard(-30, 0), hasard(-10, 20), parmi(['#f5b301', '#fcd34d']), hasard(1.2, 2.4), 1.1, 25, 1);
      ctx.globalAlpha = L < 700 ? 0.45 : 1; // téléphone : il passe derrière le titre, qui doit rester lisible
      tamponner(ctx, theme.passage, 132, passage.x, y, pente);
      ctx.globalAlpha = 1;
      if (passage.x > L + 90) { passage = null; prochainPassage = t + hasard(25, 40); }
    }
    // De temps en temps, un petit paquet de neige glisse tout seul du bord d'une carte.
    if (theme.neige && t > prochaineChute) {
      prochaineChute = t + hasard(5, 11);
      const b = parmi(bords.filter((x) => x !== sol && visible(x)));
      if (b && Math.max(...b.h) > b.max * 0.6) balayer(b, Math.random() < 0.5 ? b.x + 16 : b.x + b.l - 16, 14, 0, 40);
    }
  }

  // ---------- Boucle ----------
  const veille = () => t - touche > VEILLE;

  function redimensionner() {
    const large = innerWidth !== L;
    L = innerWidth;
    H = innerHeight;
    dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.6e6 / (L * H))); // grand écran : moins fin, mais fluide
    ciel.width = Math.ceil(L * dpr);
    ciel.height = Math.ceil(H * dpr);
    if (!large) return; // barre d'adresse du téléphone qui se replie : rien d'autre ne change
    sol?.cv.remove();
    sol = rebords ? creerBord(null, 0, 0, document.documentElement.clientWidth, 0, 99) : null;
    if (sol && theme.poses) garnirSol();
    mesurer();
    parts = [];
    peupler(true);
  }

  // Complète le nombre de motifs qui bougent, selon la taille de l'écran.
  function peupler(partout) {
    const n = borner(L * H / 8500, 60, 130);
    const nombre = { flocon: theme.neige ? n : 0, plane: theme.plane ? n * (theme.densite || 0.35) : 0, objet: theme.objets ? borner(L / 90, 6, 12) : 0, monte: theme.monte ? n * (theme.densite || 0.35) : 0, chauve: theme.chauves ? borner(L / 60, 9, 16) : 0 };
    for (const [genre, combien] of Object.entries(nombre)) {
      for (let k = parts.filter((p) => p.genre === genre && !p.bis).length; k < Math.round(combien); k++) parts.push(naitre({ genre }, partout));
    }
  }

  function etape(maintenant) {
    image = 0;
    const brut = (maintenant - avant) / 1000;
    const dt = borner(brut, 0.001, 0.034);
    avant = maintenant;
    t += dt;
    trame += 1;
    if (innerWidth !== L || innerHeight !== H) redimensionner();
    if (maintenant > prochaineMesure) mesurer();
    // Appareil lent (moins de 22 images par seconde) : un quart de motifs en moins.
    if (brut < 0.3) moyenne += (brut - moyenne) * 0.03;
    if (moyenne > 0.045 && parts.length > 20) { parts = parts.filter((p, i) => i % 4); moyenne = 0.016; }

    // Défilement : ce qui vole suit un peu la page (plus c'est près, plus ça suit) ; une secousse fait tomber de la neige.
    const dy = scrollY - defile;
    defile = scrollY;
    if (dy) {
      for (const p of parts) {
        if (p.genre === 'eclat' || p.sur) { p.y -= p.sur === sol ? 0 : dy; continue; }
        if (p.attente > 0) continue;
        p.y -= dy * (0.25 + (p.z || 0) * 0.4);
        if (p.genre === 'flocon' || p.genre === 'plane') { if (p.y < -60) p.y += H + 60; else if (p.y > H + 40 && dy < 0) p.y -= H + 60; }
      }
      if (sol && theme.mer) for (let i = 0; i < sol.v.length; i++) sol.v[i] += borner(dy, -30, 30) * Math.sin(i * 0.11) * 0.8;
      if (Math.abs(dy) > 26) for (const b of bords) if (b !== sol && visible(b) && Math.random() < 0.25) balayer(b, b.x + hasard(0, b.l), 14, 0, borner(-dy, -60, 60));
    }

    for (const b of bords) {
      if (tas && !(theme.mer && b === sol) && trame % 6 === 0) { // la neige se tasse et monte doucement, 10 fois par seconde
        for (let i = 0; i < b.h.length; i++) b.h[i] += (b.plafond[i] - b.h[i]) * (b.h[i] > b.plafond[i] ? 0.03 : veille() ? 0 : 0.0022);
        tasser(b.h);
        b.sale = true;
      }
      if (theme.herbe) {
        if (b.pousse < 1) { b.pousse = Math.min(1, b.pousse + dt / 3.5); b.sale = true; }
        if (b === sol && trame % 2) { for (const g of b.brins) g.pli *= 0.94; b.sale = true; }
      }
      if (theme.mer && b === sol) {
        const { h, v } = b;
        for (let i = 0; i < h.length; i++) v[i] += (260 * ((h[i - 1] ?? h[i]) + (h[i + 1] ?? h[i]) - 2 * h[i]) - 14 * h[i] - 1.3 * v[i]) * dt;
        for (let i = 0; i < h.length; i++) h[i] = borner(h[i] + v[i] * dt, -14, 16);
        b.sale = true;
      }
      if (b.sale && visible(b)) peindreBord(b);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, L, H);
    parts = parts.filter((p) => avancer(p, dt));
    for (const p of parts) dessinerPart(p);
    surprises(dt);
    if (parts.length || passage) image = requestAnimationFrame(etape); // plus rien ne bouge : repos jusqu'au prochain toucher
  }

  function reveiller() {
    const repos = veille();
    touche = t;
    if (repos) peupler(false); // les motifs reviennent par le bord de l'écran
    if (!image) { avant = performance.now(); image = requestAnimationFrame(etape); }
  }

  const ecoute = { passive: true, signal: fin.signal };
  addEventListener('pointerdown', (e) => { reveiller(); toucher(e.clientX, e.clientY, true); }, ecoute);
  addEventListener('pointermove', (e) => { reveiller(); toucher(e.clientX, e.clientY); }, ecoute);
  addEventListener('touchmove', (e) => { reveiller(); toucher(e.touches[0].clientX, e.touches[0].clientY); }, ecoute); // pendant un défilement, seul touchmove continue
  addEventListener('scroll', reveiller, ecoute);
  addEventListener('resize', reveiller, ecoute);
  const taille = new ResizeObserver(() => { prochaineMesure = 0; });
  taille.observe(document.body);
  avant = performance.now();
  image = requestAnimationFrame(etape);

  return { arreter() { cancelAnimationFrame(image); fin.abort(); taille.disconnect(); zone.remove(); } };
}
