// Escape game de Noël en anglais, P3 « Santa's Challenge » : le déroulé du jeu (copie de escape-noel/escape.js, 2026-12-14).
// Adresse : escape-noel-en-p3/?groupe=3&v=C (carte QR du groupe) ; version longue seulement. La progression reste sur la tablette (clé escapeNoelEnP3).
import { el } from '../js/outils.js?v=119da8d7';
import { neige } from '../js/neige.js?v=119da8d7';
import { DONNEES as D } from './donnees.js?v=119da8d7';
import { svg, lire, ecrire, effacer, etapes, etoilesJeu, bericht, codeFinal, etape, getal, objetsAtelier, bulle, phrase, image, etoile, nomEtoile, sapin, hulp, cadenas, fenetre, saisieCode, secouer } from './commun.js?v=119da8d7';
import { enfant, renne, sapinBoules, coffre, guirlande, solNeige } from '../escape-noel/dessins.js?v=119da8d7';

const main = document.querySelector('main');
let etat = null;

// ---------- Démarrage : quel groupe ? ----------
function demarrer() {
  const p = new URLSearchParams(location.search);
  const n = Number(p.get('groupe'));
  const groupe = Number.isInteger(n) && n >= 1 && n <= D.groupes.length ? n : 0;
  const court = false; // pas de version courte en anglais
  const sauve = lire();
  if (!groupe) {
    // Sans carte : on reprend la partie de la tablette s'il y en a une.
    if (sauve?.groupe) { etat = sauve; return afficher(); }
    // Sans carte QR : le groupe se choisit à l'écran (demandé par l'enseignant le 2026-12-14, comme en P6).
    return ecran(el('div', { class: 'accueil-vide' }, el('p', { class: 'grand-emoji', 'aria-hidden': 'true' }, '📷'),
      el('h1', { tabindex: '-1' }, 'Scanne la carte de ton groupe'), el('p', {}, 'Pas de carte ? Touche ton groupe :'),
      el('div', { class: 'choix-groupe-en' }, ...D.groupes.map((g, i) => bouton(el('span', { lang: 'en' }, `${D.woorden[g.beeld].emoji} ${g.naam}`), () => { location.href = `./?groupe=${i + 1}&v=${g.variante}`; })))));
  }
  // Une autre partie (autre groupe, ou autre version du même groupe) est en cours sur cette tablette.
  if (sauve?.groupe && (sauve.groupe !== groupe || !!sauve.court !== court)) {
    return ecran(el('div', { class: 'accueil-vide' }, el('p', { class: 'grand-emoji', 'aria-hidden': 'true' }, '✋'),
      el('h1', { tabindex: '-1' }, `Cette tablette joue déjà pour le groupe ${sauve.groupe} (${D.groupes[sauve.groupe - 1]?.naam || ''}${sauve.court ? ', version courte' : ''}).`),
      el('p', {}, `Demande à ${D.textes.meester}.`)), boutonCle());
  }
  // hasOwnProperty plutôt que Object.hasOwn : les tablettes Android ont parfois un vieux Chrome (avant la version 93).
  const v = Object.prototype.hasOwnProperty.call(D.finale.berichten, p.get('v') || '') ? p.get('v') : D.groupes[groupe - 1].variante;
  etat = sauve?.groupe === groupe ? sauve : { groupe, v, court, etape: 0, phase: 'jeu', sous: 0, vus: [], choix: {} };
  ecrire(etat);
  afficher();
}

function changer(modif) {
  Object.assign(etat, modif);
  ecrire(etat);
  afficher();
}
const cle = () => etapes(etat.court)[etat.etape];
const donnees = () => etape(cle(), etat.v);

// L'énigme est réussie (ou validée par un code de secours).
function gagne() {
  if (etat.etape === 0) return changer({ phase: 'bravo' });
  changer({ phase: donnees().ster ? 'ster' : 'fin' });
}
// Étape suivante : écran des rôles d'abord.
function suivante() {
  changer({ etape: etat.etape + 1, phase: 'rollen', sous: 0, vus: [], choix: {} });
}
function apresRollen() {
  changer({ phase: donnees().dossier ? 'dossier' : 'jeu' });
}

// ---------- Mise en page commune ----------
function ecran(...contenu) {
  main.replaceChildren(...contenu);
  scrollTo(0, 0);
  main.querySelector('h1, h2')?.focus({ preventScroll: true });
}
function entete() {
  const g = D.groupes[etat.groupe - 1], noms = etoilesJeu(etat.court);
  return el('header', { class: 'bandeau-noel' },
    el('div', { class: 'groupe' }, el('span', { class: 'image-groupe' }, image(g.beeld)), el('span', { lang: 'en' }, g.naam)),
    el('div', { class: 'progression' }, sapin(Math.min(noms.length, Math.max(0, etat.etape - 1 + (etat.phase === 'ster' ? 1 : 0))), etat.etape > 0 || etat.phase === 'bravo', etat.phase === 'ster', noms)));
}
function titre(texte, nl = true) {
  return el('h1', { tabindex: '-1', lang: nl ? 'en' : null }, texte);
}
function bouton(texte, action, classe = 'bouton-principal') {
  const b = el('button', { type: 'button', class: classe }, texte);
  b.addEventListener('click', action);
  return b;
}
function consigne(texte) {
  return el('p', { class: 'consigne-noel' }, texte);
}
// Bouton 🔑 de l'enseignant : un code de secours valide l'étape en cours.
// Le code de la page enseignant (pin) propose d'effacer la partie (nouvelle classe), après confirmation.
function boutonCle() {
  const b = el('button', { type: 'button', class: 'bouton-cle', 'aria-label': 'Code de l\'enseignant' }, '🔑');
  b.addEventListener('click', () => {
    const fermer = fenetre('Code de l\'enseignant', saisieCode({ valider: (code) => {
      if (code === D.pin) {
        fermer();
        // Le jeu repart à l'écran du choix du groupe (carte QR ou boutons) : un groupe mal choisi se corrige ainsi (comme en P6).
        const relancer = () => { effacer(); location.href = './'; };
        fenetre('Nouvelle classe', el('p', {}, 'Effacer la partie de cette tablette ? Le jeu recommence au début.'),
          bouton('Oui, tout effacer', relancer, 'bouton-principal danger'));
        return true;
      }
      if (!etat || !['rollen', 'dossier', 'enveloppe', 'jeu'].includes(etat.phase) || code !== donnees().secours) return false;
      fermer();
      gagne();
      return true;
    } }));
  });
  return b;
}

function afficher() {
  const phase = etat.phase;
  let contenu;
  if (phase === 'rollen') contenu = ecranRollen();
  else if (phase === 'dossier' || phase === 'enveloppe') contenu = ecranDossier(); // « enveloppe » : partie commencée avant le 2026-12-11
  else if (phase === 'ster') contenu = ecranSter();
  else if (phase === 'bravo') contenu = ecranBravoBrief();
  else if (phase === 'fin') contenu = ecranVictoire();
  else if (phase === 'diplome') contenu = ecranDiplome();
  else contenu = JEUX[cle()]();
  // Lettre, victoire et diplôme : guirlande, neige qui tombe et sol enneigé (décor seulement, demandé le 2026-12-13).
  const fete = cle() === 'accueil' || phase === 'fin' || phase === 'diplome';
  ecran(entete(), fete ? guirlande() : '', el('div', { class: `scene ${cle()} phase-${phase}` }, ...[].concat(contenu)), fete ? solNeige() : '', boutonCle());
  neige(fete);
}

// ---------- Écrans communs ----------
function ecranRollen() {
  const r = D.rollen;
  return [
    el('p', { class: 'surtitre', lang: 'en' }, `${D.textes.opdracht} ${etat.etape} · ${donnees().titel}`),
    titre(r.titel), consigne(r.fr),
    el('ul', { class: 'roles' }, ...r.lijst.map((x) => el('li', {}, el('span', { class: 'icone-role', 'aria-hidden': 'true' }, x.icoon),
      el('span', {}, el('strong', { lang: 'en' }, x.en), el('span', { class: 'fr' }, x.fr))))),
    etat.etape === 1 ? el('p', { class: 'note' }, r.uitleg) : '',
    bouton('On est prêts !', apresRollen),
  ];
}
// La feuille de l'étape dans le dossier papier du groupe (une section « Opdracht N » par étape).
function ecranDossier() {
  const n = donnees().dossier;
  return [
    el('div', { class: 'dossier-noel', 'aria-hidden': 'true' }, el('span', {}, '📂'), el('strong', {}, n)),
    titre(`Open your folder: task ${n}.`), consigne(`Ouvrez votre dossier à « ${D.textes.opdracht} ${n} ».`),
    bouton('C\'est trouvé !', () => changer({ phase: 'jeu' })),
  ];
}
function ecranSter() {
  const nom = donnees().ster;
  return [
    el('div', { class: 'grande-etoile' }, etoile(nom, true, etat.v)),
    titre(`${nomEtoile(nom)}: ${getal(nom, etat.v)}`),
    phrase(D.sterBericht),
    consigne(D.sterBericht.fr),
    bouton('Continuer ➜', suivante),
  ];
}

// ---------- Étape 0 : la lettre ----------
function accueil() {
  const a = D.accueil;
  const aide = hulp(a.indices);
  return [titre(D.textes.titre), el('div', { class: 'deux-colonnes' },
    el('div', { class: 'bulles-lettre' }, bulle(a.hallo, 'bonjour'), bulle(a.vraag, 'reflechit')),
    el('div', { class: 'cadre-noel' }, cadenas({ antwoord: a.antwoord, chiffres: true, ok: () => setTimeout(gagne, 900), aide: aide.suivant, label: 'Nombre de rennes' }), aide))];
}
function ecranBravoBrief() {
  const a = D.accueil;
  return [
    bulle(a.bravo, 'bravo'),
    el('div', { class: 'brief' }, el('span', { class: 'chiffre-brief' }, a.antwoord), el('span', { lang: 'en' }, D.textes.brief)),
    titre(a.consigne, false),
    bouton('Continuer ➜', suivante),
  ];
}

// ---------- Énigme 1 : l'atelier et l'objet disparu ----------
function enigme1() {
  const e = etape('enigme1', etat.v), objets = objetsAtelier(etat.v);
  const tous = etat.vus.length >= objets.length;
  const nomZone = el('div', { class: 'nom-objet', 'aria-live': 'polite' });
  const atelier = el('div', { class: `atelier${tous ? ' petit' : ''}` }, image('atelier', { secours: () => el('span', { class: 'fond-atelier' }) }));
  for (const o of objets) {
    const vu = etat.vus.includes(o.id);
    const b = el('button', { type: 'button', class: `objet${vu ? ' vu' : ''}`, 'aria-label': vu ? D.woorden[o.id].en : 'Objet à découvrir' },
      image(o.id), el('span', { class: 'coche', 'aria-hidden': 'true' }, '✓'));
    Object.assign(b.style, { left: `${o.x}%`, top: `${o.y}%` }); // la politique de sécurité refuse l'attribut style
    b.addEventListener('click', () => {
      atelier.querySelectorAll('.objet.actif').forEach((x) => x.classList.remove('actif'));
      b.classList.add('actif', 'vu');
      b.setAttribute('aria-label', D.woorden[o.id].en);
      nomZone.replaceChildren(el('strong', { lang: 'en' }, D.woorden[o.id].en));
      if (!etat.vus.includes(o.id)) {
        etat.vus.push(o.id);
        ecrire(etat);
        compteur.textContent = `${etat.vus.length} / ${objets.length}`;
        // Les 12 objets touchés : le Père Noël parle (après un petit temps pour lire le dernier mot).
        if (etat.vus.length === objets.length) setTimeout(afficher, 1600);
      }
    });
    atelier.append(b);
  }
  const compteur = el('span', { class: 'compteur-noel' }, `${etat.vus.length} / ${objets.length}`);
  if (!tous) return [el('div', { class: 'ligne-consigne' }, consigne(e.consigne), compteur), atelier, nomZone];
  const aide = hulp(e.indices);
  return [
    el('div', { class: 'deux-colonnes' },
      el('div', {}, atelier, nomZone),
      el('div', {}, bulle(e.ontbreekt, 'reflechit'),
        cadenas({ antwoord: e.antwoord, ok: () => setTimeout(gagne, 900), aide: aide.suivant, label: 'Objet disparu' }), aide)),
  ];
}

// ---------- Énigme 2 : le message codé de l'elfe ----------
function enigme2() {
  const e = etape('enigme2', etat.v);
  const mot = e.mots[etat.sous];
  const aide = hulp(mot.indices || e.indices);
  const exemple = el('div', { class: 'mot-elfe' },
    el('div', { class: 'tete-elfe' }, image('elf')),
    el('div', {}, phrase(e.elf, 'bulle-noel'),
      el('p', { class: 'exemple-noel', lang: 'en' }, el('span', { class: 'mini' }, image(e.voorbeeld)), `${e.voorbeeld} → `, el('mark', {}, e.voorbeeld[0].toUpperCase()))));
  const rangee = el('div', { class: `rangee-images${mot.pijl ? ' avec-fleche' : ''}` },
    ...(mot.pijl ? [el('div', { class: 'fleche-noel' }, svg('0 0 300 70', '<polygon points="6,35 72,4 72,22 294,22 294,48 72,48 72,66" fill="#b91c1c" stroke="#13203b" stroke-width="5" stroke-linejoin="round"/>', 'Grande flèche vers la gauche'))] : []),
    el('div', { class: 'images' }, ...mot.beelden.map((id) => el('span', { class: 'carte-image' }, image(id)))));
  const zone = el('div', { class: 'zone-mot' });
  const trouve = () => {
    const fin = etat.sous === e.mots.length - 1;
    zone.replaceChildren(el('div', { class: 'mot-trouve', 'aria-live': 'polite' },
      mot.woord ? el('span', { class: 'carte-image grande' }, image(mot.woord)) : '',
      el('p', { class: 'mot-grand', lang: 'en' }, mot.bravo || `${D.woorden[mot.woord].en}!`),
      bouton(fin ? 'Continuer ➜' : 'Mot suivant ➜', () => (fin ? gagne() : changer({ sous: etat.sous + 1 })))));
  };
  zone.append(cadenas({ antwoord: mot.antwoord, ok: () => setTimeout(trouve, 700), aide: aide.suivant, label: `Mot ${etat.sous + 1}` }), aide);
  return el('div', { class: 'deux-colonnes' },
    el('div', {}, exemple,
      el('div', { class: 'ligne-consigne' }, consigne(e.consigne), el('span', { class: 'compteur-noel', lang: 'en' }, `${D.textes.woord} ${etat.sous + 1} / ${e.mots.length}`)),
      rangee),
    zone);
}

// ---------- Énigme 3 : qui reçoit quel cadeau ? ----------
function enigme3() {
  const e = etape('enigme3', etat.v);
  const choix = etat.choix;
  const message = el('p', { class: 'message-cadenas', 'aria-live': 'polite' });
  const aide = hulp(e.indices);
  let rates = 0;
  const demande = el('button', { type: 'button', class: 'bouton-indice', hidden: '' }, `💡 ${D.indiceDemande}`);
  demande.addEventListener('click', () => { demande.hidden = true; aide.suivant(); });
  const lignes = e.kinderen.map((k) => el('div', { class: 'ligne-enfant', role: 'group', 'aria-label': k.naam },
    el('div', { class: 'enfant' }, image(k.naam.toLowerCase(), { secours: () => enfant(k.kenmerk, k.naam), alt: k.naam }), el('strong', {}, k.naam)),
    el('div', { class: 'cadeaux' }, ...e.cadeaus.map((c) => {
      const b = el('button', { type: 'button', class: 'cadeau', 'aria-pressed': String(choix[k.naam] === c), 'aria-label': `${k.naam} : ${D.woorden[c].en}` }, image(c));
      b.addEventListener('click', () => {
        choix[k.naam] = c;
        ecrire(etat);
        b.parentElement.querySelectorAll('.cadeau').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        message.replaceChildren();
      });
      return b;
    }))));
  const verifier = bouton('✓ Vérifier', () => {
    if (e.kinderen.some((k) => !choix[k.naam])) { message.className = 'message-cadenas'; message.textContent = 'Choisissez un cadeau pour chaque enfant.'; return; }
    if (e.kinderen.every((k) => choix[k.naam] === e.oplossing[k.naam])) {
      message.className = 'message-cadenas juste';
      message.replaceChildren(el('span', { class: 'signe', 'aria-hidden': 'true' }, '✓'), ' Bravo !');
      return setTimeout(gagne, 900);
    }
    rates++;
    message.className = 'message-cadenas faux';
    message.replaceChildren(el('span', { class: 'signe', 'aria-hidden': 'true' }, '✗'), ' ', el('span', { lang: 'en' }, e.fout.en));
    if (rates % 3 === 0) demande.hidden = false;
  });
  return [
    el('div', { class: 'deux-colonnes' },
      el('div', {}, consigne(e.consigne),
        el('ol', { class: 'aanwijzingen' }, ...e.aanwijzingen.map((a) => el('li', {}, phrase(a)))),
        el('p', { class: 'aide-geen', lang: 'en' }, e.geen)),
      el('div', {}, ...lignes, verifier, message, demande, aide)),
  ];
}

// Le mot trouvé en grand (ex. « NEGEN = 9! ») avec le bouton pour continuer.
function bravoMot(texte, action, libelle = 'Continuer ➜') {
  return el('div', { class: 'mot-trouve', 'aria-live': 'polite' }, el('p', { class: 'mot-grand', lang: 'en' }, texte), bouton(libelle, action));
}
function croix(message, texte, nl = false) {
  message.className = 'message-cadenas faux';
  message.replaceChildren(el('span', { class: 'signe', 'aria-hidden': 'true' }, '✗'), ' ', el('span', { lang: nl ? 'en' : null }, texte));
}

// ---------- Énigme 4 : le renne perdu ----------
function enigme4() {
  const e = etape('enigme4', etat.v);
  const aide = hulp(e.indices);
  const ecurie = el('div', { class: 'ecurie-noel' }, image('stal', { secours: () => el('span', { class: 'fond-stal-noel' }) }),
    el('ul', { class: 'stalles-noel' }, ...e.stallen.map((s) => el('li', { class: 'stalle-noel' }, renne(s), el('strong', { lang: 'en' }, s.label)))));
  return el('div', { class: 'deux-colonnes chiffres-noel' },
    el('div', {}, bulle(e.bericht, 'telefoon'), ecurie),
    el('div', {}, consigne(e.consigne),
      cadenas({ antwoord: e.antwoord, chiffres: true, ok: () => setTimeout(gagne, 900), aide: aide.suivant, label: 'Numéro de la stalle' }), aide));
}

// ---------- Énigme 5 : le mot mystère des mots mêlés (feuille du dossier) ----------
function enigme5() {
  const e = etape('enigme5', etat.v);
  const aide = hulp(e.indices);
  const zone = el('div', {});
  zone.append(cadenas({ antwoord: e.antwoord, ok: () => setTimeout(() => zone.replaceChildren(bravoMot(e.bravo, gagne)), 700), aide: aide.suivant, label: 'Nombre mystère' }), aide);
  return el('div', { class: 'deux-colonnes' },
    el('div', {}, bulle(e.zoek, 'reflechit'), consigne(e.fr), el('p', { class: 'aide-geen', lang: 'en' }, '→ ↓ ↘')),
    zone);
}

// ---------- Énigme 6 : le chemin sur le plan, 4 mini-énigmes puis la maison ----------
const SENS = { rechts: [0, 'vers la droite'], onder: [90, 'vers le bas'], links: [180, 'vers la gauche'], boven: [270, 'vers le haut'] };
function pijl(richting) {
  const [angle, nom] = SENS[richting];
  return svg('0 0 100 100', `<polygon points="6,38 58,38 58,14 94,50 58,86 58,62 6,62" fill="#7c3aed" stroke="#13203b" stroke-width="5" stroke-linejoin="round" transform="rotate(${angle} 50 50)"/>`, nom);
}
function enigme6() {
  const e = etape('enigme6', etat.v), i = etat.sous, n = e.etappes.length;
  const aide = hulp(e.indices);
  const route = el('ol', { class: 'route-noel', 'aria-label': 'Le chemin' }, ...e.etappes.map((x, k) => el('li', { class: k === i ? 'actuelle' : '' },
    pijl(x.richting), el('strong', {}, k < i ? x.antwoord : '?'))));
  const elfje = el('div', { class: 'mot-elfe' }, el('div', { class: 'tete-elfe' }, image('elf')), phrase(e.elfje, 'bulle-noel'));
  if (i >= n) {
    return el('div', { class: 'deux-colonnes chiffres-noel' },
      el('div', {}, elfje, route, consigne('Suivez le chemin sur le plan. On passe sur les sapins et les maisons.')),
      el('div', {}, bulle(e.vraag, 'reflechit'),
        cadenas({ antwoord: e.antwoord, chiffres: true, ok: () => setTimeout(gagne, 900), aide: aide.suivant, label: 'Numéro de la maison' }), aide));
  }
  const x = e.etappes[i];
  const zone = el('div', {});
  const trouve = () => zone.replaceChildren(el('div', { class: 'mot-trouve', 'aria-live': 'polite' },
    el('div', { class: 'pijl-grand' }, pijl(x.richting), el('strong', { class: 'mot-grand' }, x.antwoord)),
    consigne('Tracez ce chemin sur le plan.'),
    bouton(i === n - 1 ? 'Continuer ➜' : 'Étape suivante ➜', () => changer({ sous: i + 1, choix: {} }))));
  if (x.keuze && !etat.choix.wie) {
    // D'abord deviner l'objet (choix par images), gardé au rechargement.
    const message = el('p', { class: 'message-cadenas', 'aria-live': 'polite' });
    const choix = el('div', { class: 'images' }, ...x.keuze.map((id) => {
      const b = el('button', { type: 'button', class: 'carte-image choix-noel', 'aria-label': D.woorden[id].en }, image(id));
      b.addEventListener('click', () => (id === x.goed ? changer({ choix: { wie: true } }) : (croix(message, D.fout), secouer(b))));
      return b;
    }));
    zone.append(bulle(x.vraag, 'reflechit'), consigne('Touchez la bonne image.'), choix, message, aide);
  } else {
    if (x.keuze) zone.append(el('p', { class: 'exemple-noel objet-trouve-noel', lang: 'en' }, el('span', { class: 'mini' }, image(x.goed)), `${D.woorden[x.goed].en.replace(/^the /, '')}!`)); // « bell! » et non « the bell! » : on compte les lettres du nom
    zone.append(bulle(x.vraag2 || x.vraag, 'reflechit'),
      cadenas({ antwoord: x.antwoord, chiffres: true, ok: () => setTimeout(trouve, 700), aide: aide.suivant, label: `Étape ${i + 1}` }), aide);
  }
  return el('div', { class: 'deux-colonnes chiffres-noel' },
    el('div', {}, elfje, el('div', { class: 'ligne-consigne' }, consigne('Trouvez le nombre.'), el('span', { class: 'compteur-noel', lang: 'en' }, `${D.textes.stap} ${i + 1} / ${n}`)), route,
      ...(x.sapin ? [el('div', { class: 'sapin-boules-noel' }, sapinBoules())] : [])),
    zone);
}

// ---------- Finale : le coffre ----------
function finale() {
  const f = D.finale;
  const aide = hulp(f.indices);
  const telefoon = etat.choix.lu
    ? bulle(bericht(etat.v, etat.court), 'telefoon')
    : el('div', { class: 'telefoon-noel' }, el('span', { class: 'grand-emoji', 'aria-hidden': 'true' }, '📞'),
      consigne('Le téléphone sonne !'), bouton(D.textes.lees, () => changer({ choix: { lu: true } })));
  return el('div', { class: 'deux-colonnes chiffres-noel' },
    el('div', {}, el('div', { class: 'kist-noel' }, image('kist', { secours: () => coffre(false) })), telefoon),
    el('div', {}, consigne('Trouvez le code du coffre.'),
      cadenas({ antwoord: codeFinal(etat.v, etat.court), chiffres: true, ok: () => setTimeout(gagne, 900), aide: aide.suivant, label: 'Code du coffre' }), aide));
}
function ecranVictoire() {
  return [
    el('div', { class: 'victoire-noel' }, image('victoire', { secours: () => coffre(true) })),
    el('div', { class: 'etoiles-fin-noel' }, ...etoilesJeu(etat.court).map((n) => etoile(n, true, etat.v))),
    bulle(D.finale.victoire, 'bravo'),
    bouton('Notre diplôme ➜', () => changer({ phase: 'diplome' })),
  ];
}
function ecranDiplome() {
  const g = D.groupes[etat.groupe - 1];
  return el('div', { class: 'diplome-noel' },
    el('p', { class: 'surtitre', lang: 'en' }, D.textes.diplome),
    el('div', { class: 'image-diplome-noel' }, image(g.beeld)),
    titre(g.naam),
    el('div', { class: 'etoiles-fin-noel' }, ...etoilesJeu(etat.court).map((n) => etoile(n, false))),
    el('p', { class: 'mot-secret-noel' }, 'Mot secret : ', el('strong', { lang: 'en' }, D.motSecret)),
    el('p', { class: 'signature-noel', lang: 'en' }, D.textes.meester),
    consigne(D.finale.diplome));
}

const JEUX = { accueil, enigme1, enigme2, enigme3, enigme4, enigme5, enigme6, finale };

document.title = D.textes.titre;
demarrer();
