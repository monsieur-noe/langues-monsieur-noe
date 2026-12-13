// =====================================================================
// ESCAPE GAME DE NOËL « De uitdaging van de Kerstman » : LE FICHIER DE DONNÉES
// =====================================================================
// C'est le seul fichier que vous modifiez. Tout le reste est du code.
//
// Règles pour ne rien casser :
//  - Changez seulement le texte ENTRE les guillemets '…'.
//  - Une apostrophe dans un texte s'écrit \' (exemple : 'C\'est ouvert !').
//  - Gardez les virgules en fin de ligne.
//  - Les lignes qui commencent par // sont des explications : le jeu les ignore.
//
// Les images : dossier escape-noel/images/, nom = le mot entre guillemets + .png
//   (exemple : 'kerstman' → images/kerstman.png). Sans image, un dessin provisoire s'affiche.
// Aucun son dans ce jeu (décidé le 2026-12-11).
//
// « dossier: 2 » = l'étape a une section « Opdracht 2 » dans le dossier papier de chaque groupe.
//
// « varianten » (décidé le 2026-12-13) : chaque groupe a ses propres réponses. Ce qui est écrit
// directement dans une énigme vaut pour la variante A ; « varianten: { B: {…} } » remplace, pour le
// groupe B, seulement les lignes écrites dedans. « getal » = le chiffre de l'étoile de cette variante.
// Après une modification : node tests/variantes-noel.test.js vérifie que tout tient encore.
// =====================================================================

export const DONNEES = {

  // Adresse du jeu en ligne : elle est écrite dans les codes QR.
  adresse: 'https://monsieur-noe.github.io/langues-monsieur-noe/escape-noel/',

  // Code de la page enseignant (maitre.html). Ce n'est pas une vraie protection :
  // il empêche seulement les élèves de tomber dessus.
  pin: '2512',

  // Mot secret du diplôme, à la fin du jeu.
  motSecret: 'SNEEUW',

  // Les groupes : un par ligne. Le nombre de lignes = le nombre de groupes.
  // « beeld » = l'image du groupe, prise parmi les mots du woordenboek plus bas.
  // La variante (A à F) change les réponses des énigmes et le code final : une variante par groupe.
  groupes: [
    { naam: 'Groep Ster', beeld: 'ster', variante: 'A' },
    { naam: 'Groep Bel', beeld: 'bel', variante: 'B' },
    { naam: 'Groep Slee', beeld: 'slee', variante: 'C' },
    { naam: 'Groep Kaars', beeld: 'kaars', variante: 'D' },
    { naam: 'Groep Elf', beeld: 'elf', variante: 'E' },
    { naam: 'Groep Sneeuwman', beeld: 'sneeuwman', variante: 'F' },
  ],

  // Les étoiles : couleur (nom néerlandais) et chiffre.
  sterren: {
    groen: { getal: 2, kleur: '#16a34a' },
    geel: { getal: 6, kleur: '#facc15' },
    rood: { getal: 3, kleur: '#dc2626' },
    blauw: { getal: 7, kleur: '#2563eb' },
    oranje: { getal: 9, kleur: '#f97316' },
    paars: { getal: 8, kleur: '#7c3aed' },
  },

  // Tous les mots avec image. « nl » = le mot avec l'article ; « emoji » = le dessin provisoire.
  woorden: {
    // Les 13 mots du woordenboek
    kerstman: { nl: 'de kerstman', emoji: '🎅' },
    kerstboom: { nl: 'de kerstboom', emoji: '🎄' },
    cadeau: { nl: 'het cadeau', emoji: '🎁' },
    ster: { nl: 'de ster', emoji: '⭐' },
    sneeuwman: { nl: 'de sneeuwman', emoji: '⛄' },
    rendier: { nl: 'het rendier', emoji: '🦌' },
    kerstbal: { nl: 'de kerstbal', emoji: '🔴' },
    kaars: { nl: 'de kaars', emoji: '🕯️' },
    bel: { nl: 'de bel', emoji: '🔔' },
    slee: { nl: 'de slee', emoji: '🛷' },
    kerstsok: { nl: 'de kerstsok', emoji: '🧦' },
    elf: { nl: 'de elf', emoji: '🧝' },
    sjaal: { nl: 'de sjaal', emoji: '🧣' },
    // Le codeboek de l'elfe (6 utiles + 6 pièges)
    boek: { nl: 'het boek', emoji: '📖' },
    lat: { nl: 'de lat', emoji: '📏' },
    trein: { nl: 'de trein', emoji: '🚂' },
    auto: { nl: 'de auto', emoji: '🚗' },
    zon: { nl: 'de zon', emoji: '☀️' },
    fiets: { nl: 'de fiets', emoji: '🚲' },
    bus: { nl: 'de bus', emoji: '🚌' },
    muts: { nl: 'de muts', emoji: '🧢' },
    trui: { nl: 'de trui', emoji: '👕' },
    schaar: { nl: 'de schaar', emoji: '✂️' },
    pen: { nl: 'de pen', emoji: '🖊️' },
    boot: { nl: 'de boot', emoji: '⛵' },
    // Les cadeaux de l'énigme 3 (trein et boek sont déjà plus haut)
    bal: { nl: 'de bal', emoji: '⚽' },
    beer: { nl: 'de beer', emoji: '🧸' },
    // Les mots à étoile du woordzoeker (avec elf) : leurs premières lettres donnent NEGEN
    neus: { nl: 'de neus', emoji: '👃' },
    gans: { nl: 'de gans', emoji: '🪿' },
    engel: { nl: 'de engel', emoji: '👼' },
    noot: { nl: 'de noot', emoji: '🌰' },
    // Ajoutés au codeboek pour les woordzoekers des autres groupes (TWEE, ZEVEN, ACHT)
    vis: { nl: 'de vis', emoji: '🐟' },
    wortel: { nl: 'de wortel', emoji: '🥕' },
    huis: { nl: 'het huis', emoji: '🏠' },
  },

  // Les images du Père Noël (dossier images/). Sans image : 🎅.
  kerstmanPoses: { bonjour: 'kerstman-bonjour', reflechit: 'kerstman-reflechit', bravo: 'kerstman-bravo', telefoon: 'kerstman-telefoon' },

  // Messages communs
  fout: 'Pas encore. Essayez encore !',
  indiceDemande: 'Besoin d\'un indice ?',
  hulpKnop: 'Hulp van de Kerstman',
  hulpOp: 'Vraag het aan meester Noé!',
  sterBericht: { nl: 'Noteer het getal op jullie sterrenkaart!', fr: 'Notez le chiffre sur votre carte.' },
  rollen: {
    titel: 'Wissel de rollen!',
    fr: 'Changez de rôle.',
    lijst: [
      { icoon: '🖐️', nl: 'De tablethouder', fr: 'touche l\'écran' },
      { icoon: '📖', nl: 'De lezer', fr: 'lit à voix haute' },
      { icoon: '✏️', nl: 'De schrijver', fr: 'note sur la sterrenkaart' },
      { icoon: '🔍', nl: 'De controleur', fr: 'vérifie avec le woordenboek' },
    ],
    // Écrit seulement avant l'énigme 1 :
    uitleg: 'Chaque défi donne une étoile avec un chiffre. Notez-le sur votre sterrenkaart.',
  },

  // =================================================================
  // LES ÉTAPES, dans l'ordre. « secours » = le code de secours (bouton 🔑).
  // =================================================================

  accueil: {
    secours: '1000',
    hallo: { nl: 'Ho ho ho! Kunnen jullie mijn raadsels oplossen?' },
    vraag: { nl: 'Kijk goed naar mijn brief. Hoeveel rendieren trekken mijn slee?' },
    antwoord: '4',
    bravo: { nl: 'Bravo! Dat is het getal van mijn brief.' },
    consigne: 'Notez 4 dans la case « brief ».',
    indices: ['Regardez le dessin en bas de la lettre.', 'Comptez les rennes devant le traîneau.'],
  },

  enigme1: {
    titel: 'De werkplaats',
    secours: '1111',
    ster: 'groen',
    consigne: 'Touchez chaque objet de l\'atelier.',
    // Les 12 objets et leur place dans l'atelier (x = de gauche à droite, y = de haut en bas, en %).
    // Jamais de kerstsok ici ! (Pour un autre groupe, l'objet qui manque prend la place de la kerstsok.)
    objets: [
      { id: 'kerstman', x: 13, y: 22 }, { id: 'ster', x: 38, y: 16 }, { id: 'kerstbal', x: 63, y: 24 }, { id: 'kerstboom', x: 87, y: 20 },
      { id: 'elf', x: 20, y: 52 }, { id: 'kaars', x: 45, y: 48 }, { id: 'bel', x: 68, y: 55 }, { id: 'sjaal', x: 89, y: 50 },
      { id: 'rendier', x: 13, y: 82 }, { id: 'cadeau', x: 38, y: 84 }, { id: 'slee', x: 63, y: 80 }, { id: 'sneeuwman', x: 87, y: 83 },
    ],
    ontbreekt: { nl: 'Oh nee! Er ontbreekt iets in mijn werkplaats! Welk voorwerp ontbreekt? Kijk in jullie woordenboek.' },
    antwoord: 'KERSTSOK',
    indices: ['Comparez l\'écran et le woordenboek, objet par objet.', 'Cochez sur le papier chaque objet que vous voyez à l\'écran.'],
    // L'objet qui manque, pour chaque groupe. Son nombre de lettres ne doit être ni 4 ni 5
    // (neus, gans, noot, engel sont aussi dans le woordenboek sans être dans l'atelier).
    varianten: {
      B: { antwoord: 'RENDIER' },
      C: { antwoord: 'CADEAU' },
      D: { antwoord: 'SNEEUWMAN' }, // pas KERSTBOOM : le petit sapin du bandeau est visible (2026-12-13)
      E: { antwoord: 'KERSTBAL' },
      F: { antwoord: 'ELF' },
    },
  },

  enigme2: {
    titel: 'De geheime code van de elf',
    secours: '2222',
    ster: 'geel',
    dossier: 2,
    elf: { nl: 'Mijn geheime code! Neem de eerste letter.' },
    voorbeeld: 'fiets', // l'exemple : 🚲 fiets → F
    consigne: 'Trouvez le mot secret.',
    // Les 4 mots, un par un. « beelden » = les images de gauche à droite.
    // « pijl: true » = grande flèche ⬅️ : on lit de droite à gauche.
    // « woord » = l'image montrée quand le mot est trouvé ; « bravo » = ce qui est écrit à ce moment.
    mots: [
      { beelden: ['boek', 'elf', 'lat'], antwoord: 'BEL', woord: 'bel' },
      { beelden: ['sneeuwman', 'trein', 'elf', 'rendier'], antwoord: 'STER', woord: 'ster' },
      { beelden: ['kerstboom', 'auto', 'auto', 'rendier', 'sjaal'], antwoord: 'KAARS', woord: 'kaars' },
      { beelden: ['ster', 'elf', 'zon'], pijl: true, antwoord: 'ZES', bravo: 'ZES = 6!',
        indices: ['Regardez la flèche au-dessus des images.', 'Lisez de droite à gauche.'] },
    ],
    indices: ['Cherchez chaque image dans le woordenboek ou le codeboek.', 'Gardez seulement la première lettre de chaque mot.'],
    // Les 3 premiers mots changent pour chaque groupe ; le mot 4 (ZES, à l'envers) reste le même.
    varianten: {
      B: { mots: [
        { beelden: ['schaar', 'lat', 'engel', 'elf'], antwoord: 'SLEE', woord: 'slee' },
        { beelden: ['engel', 'lat', 'fiets'], antwoord: 'ELF', woord: 'elf' },
        { beelden: ['bus', 'engel', 'lat'], antwoord: 'BEL', woord: 'bel' },
        { beelden: ['ster', 'elf', 'zon'], pijl: true, antwoord: 'ZES', bravo: 'ZES = 6!', indices: ['Regardez la flèche au-dessus des images.', 'Lisez de droite à gauche.'] },
      ] },
      C: { mots: [
        { beelden: ['elf', 'neus', 'gans', 'elf', 'lat'], antwoord: 'ENGEL', woord: 'engel' },
        { beelden: ['kerstman', 'auto', 'auto', 'rendier', 'schaar'], antwoord: 'KAARS', woord: 'kaars' },
        { beelden: ['sneeuwman', 'lat', 'elf', 'engel'], antwoord: 'SLEE', woord: 'slee' },
        { beelden: ['ster', 'elf', 'zon'], pijl: true, antwoord: 'ZES', bravo: 'ZES = 6!', indices: ['Regardez la flèche au-dessus des images.', 'Lisez de droite à gauche.'] },
      ] },
      D: { mots: [
        { beelden: ['sjaal', 'trui', 'engel', 'rendier'], antwoord: 'STER', woord: 'ster' },
        { beelden: ['ster', 'lat', 'engel', 'elf'], antwoord: 'SLEE', woord: 'slee' },
        { beelden: ['engel', 'lat', 'fiets'], antwoord: 'ELF', woord: 'elf' },
        { beelden: ['ster', 'elf', 'zon'], pijl: true, antwoord: 'ZES', bravo: 'ZES = 6!', indices: ['Regardez la flèche au-dessus des images.', 'Lisez de droite à gauche.'] },
      ] },
      E: { mots: [
        { beelden: ['kerstsok', 'auto', 'auto', 'rendier', 'ster'], antwoord: 'KAARS', woord: 'kaars' },
        { beelden: ['engel', 'lat', 'fiets'], antwoord: 'ELF', woord: 'elf' },
        { beelden: ['schaar', 'trein', 'engel', 'rendier'], antwoord: 'STER', woord: 'ster' },
        { beelden: ['ster', 'elf', 'zon'], pijl: true, antwoord: 'ZES', bravo: 'ZES = 6!', indices: ['Regardez la flèche au-dessus des images.', 'Lisez de droite à gauche.'] },
      ] },
      F: { mots: [
        { beelden: ['boot', 'elf', 'lat'], antwoord: 'BEL', woord: 'bel' },
        { beelden: ['elf', 'noot', 'gans', 'elf', 'lat'], antwoord: 'ENGEL', woord: 'engel' },
        { beelden: ['engel', 'lat', 'fiets'], antwoord: 'ELF', woord: 'elf' },
        { beelden: ['ster', 'elf', 'zon'], pijl: true, antwoord: 'ZES', bravo: 'ZES = 6!', indices: ['Regardez la flèche au-dessus des images.', 'Lisez de droite à gauche.'] },
      ] },
    },
  },

  enigme3: {
    titel: 'Wie krijgt welk cadeau?',
    secours: '3333',
    ster: 'rood',
    dossier: 3,
    consigne: 'Donnez un cadeau à chaque enfant.',
    // Chaque enfant a UN seul signe : bril (lunettes), muts (bonnet bleu), haar (cheveux longs), sjaal (écharpe verte).
    kinderen: [
      { naam: 'Noor', kenmerk: 'bril' },
      { naam: 'Tom', kenmerk: 'muts' },
      { naam: 'Lina', kenmerk: 'haar' },
      { naam: 'Sem', kenmerk: 'sjaal' },
    ],
    cadeaus: ['trein', 'bal', 'boek', 'beer'],
    aanwijzingen: [
      { nl: 'Het kind met de groene sjaal krijgt geen bal en geen boek.' },
      { nl: 'Tom krijgt geen trein.' },
      { nl: 'Het kind met de bril krijgt de beer.' },
      { nl: 'Het kind met lang haar krijgt geen boek.' },
    ],
    geen: 'geen = ❌',
    oplossing: { Noor: 'beer', Tom: 'boek', Lina: 'bal', Sem: 'trein' },
    fout: { nl: 'Er klopt iets niet.' },
    indices: ['Commencez par l\'indice qui donne une réponse sûre.', 'Noor a des lunettes : elle reçoit l\'ours. Barrez ce qui est impossible dans la grille.'],
    // Les mêmes enfants et cadeaux, d'autres indices pour chaque groupe (une seule solution, vérifiée par le test).
    varianten: {
      B: {
        aanwijzingen: [{ nl: 'Het kind met lang haar krijgt de beer.' }, { nl: 'Sem krijgt geen bal en geen trein.' }, { nl: 'Het kind met de bril krijgt geen trein.' }, { nl: 'Tom krijgt geen boek.' }],
        oplossing: { Noor: 'bal', Tom: 'trein', Lina: 'beer', Sem: 'boek' },
        indices: ['Commencez par l\'indice qui donne une réponse sûre.', 'Lina a les cheveux longs : elle reçoit l\'ours. Barrez ce qui est impossible dans la grille.'],
      },
      C: {
        aanwijzingen: [{ nl: 'Het kind met de blauwe muts krijgt de beer.' }, { nl: 'Noor krijgt geen bal en geen boek.' }, { nl: 'Het kind met de groene sjaal krijgt geen boek.' }, { nl: 'Lina krijgt geen trein.' }],
        oplossing: { Noor: 'trein', Tom: 'beer', Lina: 'boek', Sem: 'bal' },
        indices: ['Commencez par l\'indice qui donne une réponse sûre.', 'Tom a un bonnet bleu : il reçoit l\'ours. Barrez ce qui est impossible dans la grille.'],
      },
      D: {
        aanwijzingen: [{ nl: 'Het kind met de groene sjaal krijgt de beer.' }, { nl: 'Lina krijgt geen bal en geen boek.' }, { nl: 'Het kind met de bril krijgt geen bal.' }, { nl: 'Tom krijgt geen trein.' }],
        oplossing: { Noor: 'boek', Tom: 'bal', Lina: 'trein', Sem: 'beer' },
        indices: ['Commencez par l\'indice qui donne une réponse sûre.', 'Sem a une écharpe verte : il reçoit l\'ours. Barrez ce qui est impossible dans la grille.'],
      },
      E: {
        aanwijzingen: [{ nl: 'Het kind met de blauwe muts krijgt de bal.' }, { nl: 'Het kind met lang haar krijgt geen trein en geen boek.' }, { nl: 'Sem krijgt geen trein.' }, { nl: 'Het kind met de bril krijgt geen boek.' }],
        oplossing: { Noor: 'trein', Tom: 'bal', Lina: 'beer', Sem: 'boek' },
        indices: ['Commencez par l\'indice qui donne une réponse sûre.', 'Tom a un bonnet bleu : il reçoit le ballon. Barrez ce qui est impossible dans la grille.'],
      },
      F: {
        aanwijzingen: [{ nl: 'Het kind met de bril krijgt de bal.' }, { nl: 'Tom krijgt geen trein en geen boek.' }, { nl: 'Het kind met de groene sjaal krijgt geen trein.' }, { nl: 'Lina krijgt geen boek.' }],
        oplossing: { Noor: 'bal', Tom: 'beer', Lina: 'trein', Sem: 'boek' },
        indices: ['Commencez par l\'indice qui donne une réponse sûre.', 'Noor a des lunettes : elle reçoit le ballon. Barrez ce qui est impossible dans la grille.'],
      },
    },
  },

  enigme4: {
    titel: 'Het verloren rendier',
    secours: '4444',
    ster: 'blauw',
    consigne: 'Trouvez le renne du Père Noël.',
    bericht: { nl: 'Help! Mijn lievelingsrendier is weg. Mijn rendier heeft een rode neus. Het draagt een groene sjaal. Het heeft géén bel. In welke stal staat mijn rendier?' },
    // Les 8 stalles, dans l'ordre de l'écran. neus : rood ou zwart ; sjaal : groen, rood, blauw ou geen ; bel : ja ou nee.
    stallen: [
      { label: 'twee', neus: 'zwart', sjaal: 'groen', bel: 'nee' },
      { label: 'vijf', neus: 'rood', sjaal: 'groen', bel: 'ja' },
      { label: 'drie', neus: 'rood', sjaal: 'rood', bel: 'nee' },
      { label: 'zeven', neus: 'rood', sjaal: 'groen', bel: 'nee' },
      { label: 'negen', neus: 'rood', sjaal: 'blauw', bel: 'ja' },
      { label: 'acht', neus: 'zwart', sjaal: 'rood', bel: 'ja' },
      { label: 'zes', neus: 'rood', sjaal: 'geen', bel: 'nee' },
      { label: 'vier', neus: 'zwart', sjaal: 'groen', bel: 'ja' },
    ],
    antwoord: '7',
    indices: ['Barrez les rennes qui ne correspondent pas, un détail à la fois.', 'Attention : géén bel = sans cloche.'],
    // Un autre renne pour chaque groupe (mêmes 8 stalles). getal = le chiffre de l'étoile bleue = le numéro de la stalle.
    varianten: {
      B: { bericht: { nl: 'Help! Mijn lievelingsrendier is weg. Mijn rendier heeft een zwarte neus. Het draagt een rode sjaal. Het heeft een bel. In welke stal staat mijn rendier?' }, antwoord: '8', getal: 8,
        indices: ['Barrez les rennes qui ne correspondent pas, un détail à la fois.', 'Attention : een bel = avec une cloche.'] },
      C: { bericht: { nl: 'Help! Mijn lievelingsrendier is weg. Mijn rendier heeft een rode neus. Het draagt een blauwe sjaal. Het heeft een bel. In welke stal staat mijn rendier?' }, antwoord: '9', getal: 9,
        indices: ['Barrez les rennes qui ne correspondent pas, un détail à la fois.', 'Attention : een bel = avec une cloche.'] },
      D: { bericht: { nl: 'Help! Mijn lievelingsrendier is weg. Mijn rendier heeft een zwarte neus. Het draagt een groene sjaal. Het heeft géén bel. In welke stal staat mijn rendier?' }, antwoord: '2', getal: 2 },
      E: { bericht: { nl: 'Help! Mijn lievelingsrendier is weg. Mijn rendier heeft een rode neus. Het draagt een rode sjaal. Het heeft géén bel. In welke stal staat mijn rendier?' }, antwoord: '3', getal: 3 },
      F: { bericht: { nl: 'Help! Mijn lievelingsrendier is weg. Mijn rendier heeft een zwarte neus. Het draagt een groene sjaal. Het heeft een bel. In welke stal staat mijn rendier?' }, antwoord: '4', getal: 4,
        indices: ['Barrez les rennes qui ne correspondent pas, un détail à la fois.', 'Attention : een bel = avec une cloche.'] },
    },
  },

  enigme5: {
    titel: 'De woordzoeker',
    secours: '5555',
    ster: 'oranje',
    dossier: 5,
    zoek: { nl: 'Zoek alle woorden. Daarna vinden jullie een getal.' },
    fr: 'Trouvez tous les mots, puis un nombre.',
    // Une grille 12 × 12 par variante (donc par groupe), mots en →, ↓ et ↘, lettres au hasard ailleurs (2026-12-13).
    // Fabriquées et vérifiées par tests/woordzoeker-noel.js (chaque mot une seule fois, dans les 8 sens ; aucun nombre
    // lisible par hasard). Chaque grille contient les mots de SA variante (plus bas). Sous chaque grille : où sont les mots (ligne, colonne).
    grilles: {
      A: [
        'RKJKTBBMNJHE',
        'NSEVEMEEEJLH',
        'SJRRORLEURKA',
        'ELFESLSRSEMA',
        'STERNTLTAMLS',
        'NKLDEDMUBLEC',
        'SACKNOIAGAEA',
        'LAWUGOKENSLD',
        'ERRDEAOSRJLE',
        'ESWOLIATEAFA',
        'RPNPRSODLAEU',
        'GCNMGANSALAP',
      ],
      // KERSTMAN ↘ 1,2 · NEUS ↓ 1,9 · SLEE ↓ 7,1 · STER → 5,1 · ELF → 4,1 · RENDIER ↘ 3,3 · CADEAU ↓ 6,12 · GANS → 12,5 · KERSTBAL ↘ 1,4 · KAARS ↓ 6,2 · ENGEL ↓ 6,5 · BEL ↓ 1,7 · NOOT ↘ 7,5 · SJAAL ↓ 8,10
      B: [
        'EOKAARSZOLRZ',
        'APPRRENDIERA',
        'RNDOKERSTMAN',
        'RTSACGSLHZAL',
        'TOKLNAATNEFE',
        'ZTBETEDNEOLD',
        'OEPMRAUESROL',
        'NLGNJSESACAT',
        'FFLUGETSMUMB',
        'AOOTMADBLISE',
        'LKHSJAALAEAL',
        'RKLOVNZHGLEL',
      ],
      // KERSTMAN → 3,5 · ZON ↓ 6,1 · STER ↘ 4,7 · RENDIER → 2,5 · CADEAU ↘ 4,5 · ELF ↓ 7,2 · KERSTBAL ↘ 5,3 · KAARS → 1,3 · BEL ↓ 9,12 · SLEE ↘ 9,8 · SJAAL → 11,4 · GANS ↘ 4,6 · NOOT ↘ 5,9 · NEUS ↘ 5,5
      C: [
        'TBTBIRENDIER',
        'OSKMSTERNLIS',
        'SLLEERCNEUSJ',
        'NFKERLRISRNA',
        'LAEECSUTLARA',
        'RENRRATREEVL',
        'ICGSISNMEDLS',
        'OAEDFLTOABGN',
        'SDLELFEBONAE',
        'REBEAALIATNN',
        'UALEEBENJLSN',
        'SUEELKAARSDE',
      ],
      // KERSTMAN ↘ 2,3 · ENGEL ↓ 5,3 · SLEE ↓ 4,9 · STER → 2,5 · RENDIER → 1,6 · ELF → 9,4 · CADEAU ↓ 7,2 · KERSTBAL ↘ 4,3 · KAARS → 12,6 · NEUS → 3,8 · BEL ↘ 10,3 · SJAAL ↓ 2,12 · GANS ↓ 8,11 · NOOT ↘ 7,7
      D: [
        'GOOEWPPMKASH',
        'NKEZGDVMANDD',
        'DOEROCSTAEER',
        'CKORBNLFRVIS',
        'SAETSREISURU',
        'MEDRBTENZRET',
        'REOESEMNCENM',
        'EFNAATLADEES',
        'DPNGOUBNNIIS',
        'NVTFENAADEEE',
        'SJAALLTBLLRR',
        'KNSTERNNBFIR',
      ],
      // KERSTMAN ↘ 2,2 · ZON ↘ 2,4 · SLEE ↓ 3,7 · ENGEL ↘ 7,2 · STER → 12,3 · VIS → 4,10 · RENDIER ↘ 5,6 · ELF ↓ 10,10 · CADEAU ↘ 4,1 · KERSTBAL ↘ 4,2 · KAARS ↓ 1,9 · NOOT ↘ 2,1 · BEL ↘ 6,5 · SJAAL → 11,1
      E: [
        'EEESMNPSSASL',
        'NMALWORTELJP',
        'GKERSTBALEAR',
        'EESKCADEAUAU',
        'LLMWEELFKWLI',
        'ELGIORILMESL',
        'GTKNRWSREILF',
        'ORROORETBUER',
        'DOGECOIAMEEE',
        'RENFITTITALH',
        'SSERENDIERNO',
        'OSTERAKAARSA',
      ],
      // KERSTMAN ↘ 4,4 · TREIN ↘ 7,2 · SLEE ↓ 6,11 · STER → 12,2 · WORTEL → 2,5 · RENDIER → 11,4 · ELF → 5,6 · CADEAU → 4,5 · KERSTBAL → 3,2 · ENGEL ↓ 1,1 · KAARS → 12,7 · BEL ↘ 8,9 · SJAAL ↓ 1,11 · NOOT ↘ 7,4
      F: [
        'KBRTRSPBIWEP',
        'REEHUUAHIJGU',
        'ELRECAESCJTE',
        'ERESBAESTERK',
        'SLENTLDTEESE',
        'GFFNEMNEUSJR',
        'KBTADSAWAEAS',
        'TPCUFIKNSUAT',
        'ELETSEEAHILB',
        'AESOELARABLA',
        'APBETREINRLL',
        'HUISNAVEMHSF',
      ],
      // KERSTMAN ↘ 1,1 · AUTO ↓ 7,4 · SLEE ↘ 9,5 · STER → 4,8 · CADEAU ↘ 3,5 · RENDIER ↘ 4,2 · HUIS → 12,1 · KERSTBAL ↓ 4,12 · KAARS ↘ 8,7 · TREIN → 11,5 · BEL ↓ 1,2 · ELF ↘ 4,1 · SJAAL ↓ 5,11 · NEUS → 6,7
    },
    // Les 14 mots, dans l'ordre des images de la feuille. Les mots à étoile (★1 à ★5) : leurs premières lettres donnent la réponse.
    mots: ['KERSTMAN', 'NEUS', 'SLEE', 'STER', 'ELF', 'RENDIER', 'CADEAU', 'GANS', 'KERSTBAL', 'KAARS', 'ENGEL', 'BEL', 'NOOT', 'SJAAL'],
    etoiles: ['NEUS', 'ELF', 'GANS', 'ENGEL', 'NOOT'],
    antwoord: 'NEGEN',
    bravo: 'NEGEN = 9!',
    indices: ['Regardez bien les mots avec une étoile ★.', 'Prenez la première lettre des mots ★1 à ★5.'],
    // Un autre nombre pour chaque groupe : d'autres mots à étoile (les grilles plus haut sont faites pour ces mots).
    // getal = le chiffre de l'étoile orange.
    varianten: {
      B: { mots: ['KERSTMAN', 'ZON', 'STER', 'RENDIER', 'CADEAU', 'ELF', 'KERSTBAL', 'KAARS', 'BEL', 'SLEE', 'SJAAL', 'GANS', 'NOOT', 'NEUS'],
        etoiles: ['ZON', 'ELF', 'SLEE'], antwoord: 'ZES', bravo: 'ZES = 6!', getal: 6,
        indices: ['Regardez bien les mots avec une étoile ★.', 'Prenez la première lettre des mots ★1 à ★3.'] },
      C: { mots: ['KERSTMAN', 'ENGEL', 'SLEE', 'STER', 'RENDIER', 'ELF', 'CADEAU', 'KERSTBAL', 'KAARS', 'NEUS', 'BEL', 'SJAAL', 'GANS', 'NOOT'],
        etoiles: ['ENGEL', 'ELF', 'NEUS'], antwoord: 'EEN', bravo: 'EEN = 1!', getal: 1,
        indices: ['Regardez bien les mots avec une étoile ★.', 'Prenez la première lettre des mots ★1 à ★3.'] },
      D: { mots: ['KERSTMAN', 'ZON', 'SLEE', 'ENGEL', 'STER', 'VIS', 'RENDIER', 'ELF', 'CADEAU', 'KERSTBAL', 'KAARS', 'NOOT', 'BEL', 'SJAAL'],
        etoiles: ['ZON', 'ENGEL', 'VIS', 'ELF', 'NOOT'], antwoord: 'ZEVEN', bravo: 'ZEVEN = 7!', getal: 7 },
      E: { mots: ['KERSTMAN', 'TREIN', 'SLEE', 'STER', 'WORTEL', 'RENDIER', 'ELF', 'CADEAU', 'KERSTBAL', 'ENGEL', 'KAARS', 'BEL', 'SJAAL', 'NOOT'],
        etoiles: ['TREIN', 'WORTEL', 'ELF', 'ENGEL'], antwoord: 'TWEE', bravo: 'TWEE = 2!', getal: 2,
        indices: ['Regardez bien les mots avec une étoile ★.', 'Prenez la première lettre des mots ★1 à ★4.'] },
      F: { mots: ['KERSTMAN', 'AUTO', 'SLEE', 'STER', 'CADEAU', 'RENDIER', 'HUIS', 'KERSTBAL', 'KAARS', 'TREIN', 'BEL', 'ELF', 'SJAAL', 'NEUS'],
        etoiles: ['AUTO', 'CADEAU', 'HUIS', 'TREIN'], antwoord: 'ACHT', bravo: 'ACHT = 8!', getal: 8,
        indices: ['Regardez bien les mots avec une étoile ★.', 'Prenez la première lettre des mots ★1 à ★4.'] },
    },
  },

  enigme6: {
    titel: 'De kaart van de Kerstman',
    secours: '6666',
    ster: 'paars',
    dossier: 6,
    elfje: { nl: 'Het elfje heeft de weg opgeschreven… maar de getallen zijn geheim!' },
    // richting : rechts ➡️, links ⬅️, onder ⬇️, boven ⬆️
    etappes: [
      { vraag: { nl: 'Hoeveel rendieren trekken mijn slee?' }, antwoord: '4', richting: 'rechts' },
      { vraag: { nl: 'acht – zes = ?' }, antwoord: '2', richting: 'onder' },
      { vraag: { nl: 'Tel de rode kerstballen.' }, antwoord: '3', richting: 'links', sapin: true },
      { vraag: { nl: 'Ding dong! Wie ben ik?' }, keuze: ['bel', 'ster', 'kaars', 'slee'], goed: 'bel',
        vraag2: { nl: 'Tel de letters van mijn naam.' }, antwoord: '3', richting: 'onder' },
    ],
    vraag: { nl: 'Bij welk huis komen jullie uit? Welk getal staat op de deur?' },
    antwoord: '8',
    // Le plan papier 6 × 6 : maisons (rangée, colonne, chiffre sur la porte). Départ : la slee en (1,1).
    huizen: [[6, 2, 8], [4, 2, 5], [6, 1, 1], [6, 5, 3], [2, 6, 6], [5, 4, 4]],
    indices: ['Ne comptez pas la case où vous êtes.', 'Vérifiez chaque étape avec votre doigt sur le plan.'],
    // Le même plan, un autre chemin et une autre maison pour chaque groupe. getal = le chiffre de l'étoile violette = la maison.
    varianten: {
      B: { antwoord: '5', getal: 5, etappes: [
        { vraag: { nl: 'Hoeveel rendieren trekken mijn slee?' }, antwoord: '4', richting: 'rechts' },
        { vraag: { nl: 'zeven – zes = ?' }, antwoord: '1', richting: 'rechts' },
        { vraag: { nl: 'Tel de rode kerstballen.' }, antwoord: '3', richting: 'onder', sapin: true },
        { vraag: { nl: 'Ik schijn boven in de kerstboom. Wie ben ik?' }, keuze: ['bel', 'ster', 'kaars', 'slee'], goed: 'ster',
          vraag2: { nl: 'Tel de letters van mijn naam.' }, antwoord: '4', richting: 'links' },
      ] },
      C: { antwoord: '1', getal: 1, etappes: [
        { vraag: { nl: 'Hoeveel rendieren trekken mijn slee?' }, antwoord: '4', richting: 'onder' },
        { vraag: { nl: 'twee + drie = ?' }, antwoord: '5', richting: 'rechts' },
        { vraag: { nl: 'Tel de blauwe kerstballen.' }, antwoord: '1', richting: 'onder', sapin: true },
        { vraag: { nl: 'Ik geef licht en ik smelt. Wie ben ik?' }, keuze: ['bel', 'ster', 'kaars', 'slee'], goed: 'kaars',
          vraag2: { nl: 'Tel de letters van mijn naam.' }, antwoord: '5', richting: 'links' },
      ] },
      D: { antwoord: '3', getal: 3, etappes: [
        { vraag: { nl: 'Hoeveel rendieren trekken mijn slee?' }, antwoord: '4', richting: 'rechts' },
        { vraag: { nl: 'negen – acht = ?' }, antwoord: '1', richting: 'onder' },
        { vraag: { nl: 'Tel de blauwe kerstballen.' }, antwoord: '1', richting: 'onder', sapin: true },
        { vraag: { nl: 'Ding dong! Wie ben ik?' }, keuze: ['bel', 'ster', 'kaars', 'slee'], goed: 'bel',
          vraag2: { nl: 'Tel de letters van mijn naam.' }, antwoord: '3', richting: 'onder' },
      ] },
      E: { antwoord: '6', getal: 6, etappes: [
        { vraag: { nl: 'Hoeveel rendieren trekken mijn slee?' }, antwoord: '4', richting: 'onder' },
        { vraag: { nl: 'vier – twee = ?' }, antwoord: '2', richting: 'rechts' },
        { vraag: { nl: 'Tel de rode kerstballen.' }, antwoord: '3', richting: 'boven', sapin: true },
        { vraag: { nl: 'Ding dong! Wie ben ik?' }, keuze: ['bel', 'ster', 'kaars', 'slee'], goed: 'bel',
          vraag2: { nl: 'Tel de letters van mijn naam.' }, antwoord: '3', richting: 'rechts' },
      ] },
      F: { antwoord: '4', getal: 4, etappes: [
        { vraag: { nl: 'Hoeveel rendieren trekken mijn slee?' }, antwoord: '4', richting: 'rechts' },
        { vraag: { nl: 'vijf – vier = ?' }, antwoord: '1', richting: 'onder' },
        { vraag: { nl: 'Tel de blauwe kerstballen.' }, antwoord: '1', richting: 'links', sapin: true },
        { vraag: { nl: 'Ding dong! Wie ben ik?' }, keuze: ['bel', 'ster', 'kaars', 'slee'], goed: 'bel',
          vraag2: { nl: 'Tel de letters van mijn naam.' }, antwoord: '3', richting: 'onder' },
      ] },
    },
  },

  finale: {
    titel: 'De kist',
    secours: '7777',
    // Le message du téléphone pour chaque variante, et les étoiles qu'il cite, dans l'ordre.
    // Le code = le chiffre de la lettre (4), puis les chiffres de ces étoiles.
    berichten: {
      A: { nl: 'Ho ho ho! Mijn code: eerst het getal van mijn brief. Dan de blauwe ster, dan de gele ster en dan de rode ster.', sterren: ['blauw', 'geel', 'rood'] },
      B: { nl: 'Ho ho ho! Mijn code: eerst het getal van mijn brief. Dan de paarse ster, dan de oranje ster en dan de groene ster.', sterren: ['paars', 'oranje', 'groen'] },
      C: { nl: 'Ho ho ho! Mijn code: eerst het getal van mijn brief. Dan de rode ster, dan de paarse ster en dan de blauwe ster.', sterren: ['rood', 'paars', 'blauw'] },
      D: { nl: 'Ho ho ho! Mijn code: eerst het getal van mijn brief. Dan de groene ster, dan de rode ster en dan de oranje ster.', sterren: ['groen', 'rood', 'oranje'] },
      E: { nl: 'Ho ho ho! Mijn code: eerst het getal van mijn brief. Dan de gele ster, dan de blauwe ster en dan de paarse ster.', sterren: ['geel', 'blauw', 'paars'] },
      F: { nl: 'Ho ho ho! Mijn code: eerst het getal van mijn brief. Dan de oranje ster, dan de groene ster en dan de gele ster.', sterren: ['oranje', 'groen', 'geel'] },
    },
    // Version courte (30 à 40 minutes, demandée le 2026-12-13) : adresse avec « &court=1 ».
    // Seulement la lettre, les énigmes 1 à 4 et le coffre ; le téléphone ne cite que les étoiles de ces énigmes.
    court: {
      etapes: ['accueil', 'enigme1', 'enigme2', 'enigme3', 'enigme4', 'finale'],
      berichten: {
        A: { nl: 'Ho ho ho! Mijn code: eerst het getal van mijn brief. Dan de blauwe ster, dan de gele ster en dan de rode ster.', sterren: ['blauw', 'geel', 'rood'] },
        B: { nl: 'Ho ho ho! Mijn code: eerst het getal van mijn brief. Dan de blauwe ster, dan de rode ster en dan de gele ster.', sterren: ['blauw', 'rood', 'geel'] },
        C: { nl: 'Ho ho ho! Mijn code: eerst het getal van mijn brief. Dan de rode ster, dan de blauwe ster en dan de groene ster.', sterren: ['rood', 'blauw', 'groen'] },
        D: { nl: 'Ho ho ho! Mijn code: eerst het getal van mijn brief. Dan de groene ster, dan de blauwe ster en dan de rode ster.', sterren: ['groen', 'blauw', 'rood'] },
        E: { nl: 'Ho ho ho! Mijn code: eerst het getal van mijn brief. Dan de gele ster, dan de blauwe ster en dan de groene ster.', sterren: ['geel', 'blauw', 'groen'] },
        F: { nl: 'Ho ho ho! Mijn code: eerst het getal van mijn brief. Dan de blauwe ster, dan de groene ster en dan de gele ster.', sterren: ['blauw', 'groen', 'geel'] },
      },
    },
    victoire: { nl: 'Jullie hebben mijn uitdaging aangekund! Zalig kerstfeest!' },
    diplome: 'Montrez cet écran à Meester Noé.',
    indices: ['Regardez votre sterrenkaart : chaque étoile a un chiffre.', 'N\'utilisez que les étoiles citées, dans l\'ordre.'],
  },
};
