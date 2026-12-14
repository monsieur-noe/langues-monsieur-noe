// =====================================================================
// ESCAPE GAME DE NOËL EN ANGLAIS, P3 « Santa's Challenge » : LE FICHIER DE DONNÉES
// =====================================================================
// Copie anglaise de la version longue néerlandaise (escape-noel/donnees.js), demandée le 2026-12-13.
// C'est le seul fichier que vous modifiez. Tout le reste est du code.
//
// Règles pour ne rien casser :
//  - Changez seulement le texte ENTRE les guillemets '…'.
//  - Une apostrophe dans un texte s'écrit \' (exemple : 'Santa\'s map').
//  - Gardez les virgules en fin de ligne.
//  - Les lignes qui commencent par // sont des explications : le jeu les ignore.
//
// Les images : dossier escape-noel-en-p3/images/, nom = le mot entre guillemets + .png
//   (exemple : 'santa' → images/santa.png). Sans image, un dessin provisoire s'affiche.
// Aucun son dans ce jeu.
//
// « en » = le texte anglais montré aux élèves. Les mots néerlandais qui restent (rood, groen, bril, muts, ja, nee…)
// sont des codes internes pour les dessins : ne pas les traduire.
//
// « varianten » : chaque groupe a ses propres réponses. Ce qui est écrit directement dans une énigme vaut pour la
// variante A ; « varianten: { B: {…} } » remplace, pour le groupe B, seulement les lignes écrites dedans.
// « getal » = le chiffre de l'étoile de cette variante.
// Après une modification : node tests/variantes-en-p3.test.js vérifie que tout tient encore.
// =====================================================================

export const DONNEES = {

  // Adresse du jeu en ligne : elle est écrite dans les codes QR.
  adresse: 'https://monsieur-noe.github.io/langues-monsieur-noe/escape-noel-en-p3/',

  // Code de la page enseignant (maitre.html) et de la remise à zéro (bouton 🔑).
  pin: '2512',

  // Mot secret du diplôme, à la fin du jeu.
  motSecret: 'SNOW',

  // Les mots de l'écran et des feuilles qui ne sont pas dans une énigme.
  textes: {
    titre: 'Santa\'s Challenge',
    diplome: 'Santa\'s diploma',
    meester: 'Mr Noé',
    opdracht: 'Task',
    brief: 'letter',
    deBrief: 'The letter',
    woord: 'Word',
    stap: 'Step',
    lees: 'Read the message',
    vanKerstman: 'From Santa',
    sterrenkaart: 'My star card',
    rollen: 'The roles',
    woordenboek: 'The wordbook',
    codeboek: 'The elf\'s code book',
    ja: '✓ = yes',
    start: 'start',
    voorbeeld: 'Example:',
    kaart: 'The map of Christmas Village',
    stal: 'stable',
    huis: 'house',
    groep: 'Group:',
  },

  // Les groupes : un par ligne. « beeld » = l'image du groupe, prise parmi les mots du wordbook plus bas.
  groupes: [
    { naam: 'Group Star', beeld: 'star', variante: 'A' },
    { naam: 'Group Bell', beeld: 'bell', variante: 'B' },
    { naam: 'Group Sleigh', beeld: 'sleigh', variante: 'C' },
    { naam: 'Group Candle', beeld: 'candle', variante: 'D' },
    { naam: 'Group Elf', beeld: 'elf', variante: 'E' },
    { naam: 'Group Snowman', beeld: 'snowman', variante: 'F' },
  ],

  // Les étoiles : nom anglais de la couleur, chiffre (variante A) et couleur à l'écran.
  sterren: {
    groen: { naam: 'green', getal: 2, kleur: '#16a34a' },
    geel: { naam: 'yellow', getal: 1, kleur: '#facc15' },
    rood: { naam: 'red', getal: 3, kleur: '#dc2626' },
    blauw: { naam: 'blue', getal: 7, kleur: '#2563eb' },
    oranje: { naam: 'orange', getal: 3, kleur: '#f97316' },
    paars: { naam: 'purple', getal: 8, kleur: '#7c3aed' },
  },

  // Tous les mots avec image. « en » = le mot avec l'article ; « emoji » = le dessin provisoire.
  woorden: {
    // Les 13 mots de Noël du wordbook
    santa: { en: 'Santa', emoji: '🎅' },
    tree: { en: 'the tree', emoji: '🎄' },
    present: { en: 'the present', emoji: '🎁' },
    star: { en: 'the star', emoji: '⭐' },
    snowman: { en: 'the snowman', emoji: '⛄' },
    reindeer: { en: 'the reindeer', emoji: '🦌' },
    bauble: { en: 'the bauble', emoji: '🔴' },
    candle: { en: 'the candle', emoji: '🕯️' },
    bell: { en: 'the bell', emoji: '🔔' },
    sleigh: { en: 'the sleigh', emoji: '🛷' },
    stocking: { en: 'the stocking', emoji: '🧦' },
    elf: { en: 'the elf', emoji: '🧝' },
    scarf: { en: 'the scarf', emoji: '🧣' },
    // Mots du word search (variante A) qui sont aussi dans le wordbook
    hat: { en: 'the hat', emoji: '🎩' },
    egg: { en: 'the egg', emoji: '🥚' },
    // Le code book de l'elfe (mots utiles et pièges ; mots de P3 et mots transparents, accord du 2026-12-13)
    apple: { en: 'the apple', emoji: '🍎' },
    book: { en: 'the book', emoji: '📖' },
    bus: { en: 'the bus', emoji: '🚌' },
    car: { en: 'the car', emoji: '🚗' },
    fish: { en: 'the fish', emoji: '🐟' },
    lion: { en: 'the lion', emoji: '🦁' },
    nose: { en: 'the nose', emoji: '👃' },
    orange: { en: 'the orange', emoji: '🍊' },
    pen: { en: 'the pen', emoji: '🖊️' },
    ruler: { en: 'the ruler', emoji: '📏' },
    scissors: { en: 'the scissors', emoji: '✂️' },
    taxi: { en: 'the taxi', emoji: '🚕' },
    train: { en: 'the train', emoji: '🚂' },
    window: { en: 'the window', emoji: '🪟' },
    zebra: { en: 'the zebra', emoji: '🦓' },
    // Les cadeaux de l'énigme 3 (train et book sont déjà plus haut)
    ball: { en: 'the ball', emoji: '⚽' },
    teddy: { en: 'the teddy', emoji: '🧸' },
  },

  // Le code book de l'elfe (feuille Task 2), dans l'ordre de la feuille.
  codeboek: ['window', 'pen', 'lion', 'taxi', 'orange', 'car', 'zebra', 'ruler', 'fish', 'book', 'scissors', 'nose', 'apple', 'bus', 'train'],

  // Les images du Père Noël (dossier images/). Sans image : 🎅.
  kerstmanPoses: { bonjour: 'santa-hello', reflechit: 'santa-thinks', bravo: 'santa-bravo', telefoon: 'santa-phone' },

  // Messages communs
  fout: 'Pas encore. Essayez encore !',
  indiceDemande: 'Besoin d\'un indice ?',
  hulpKnop: 'Help from Santa',
  hulpOp: 'Ask Mr Noé!',
  sterBericht: { en: 'Write the number on your star card!', fr: 'Notez le chiffre sur votre carte.' },
  rollen: {
    titel: 'Change roles!',
    fr: 'Changez de rôle.',
    lijst: [
      { icoon: '🖐️', en: 'The tablet holder', fr: 'touche l\'écran' },
      { icoon: '📖', en: 'The reader', fr: 'lit à voix haute' },
      { icoon: '✏️', en: 'The writer', fr: 'note sur la star card' },
      { icoon: '🔍', en: 'The checker', fr: 'vérifie avec le wordbook' },
    ],
    // Écrit seulement avant l'énigme 1 :
    uitleg: 'Chaque défi donne une étoile avec un chiffre. Notez-le sur votre star card.',
  },

  // =================================================================
  // LES ÉTAPES, dans l'ordre. « secours » = le code de secours (bouton 🔑).
  // =================================================================

  accueil: {
    secours: '1000',
    hallo: { en: 'Ho ho ho! Can you solve my riddles?' },
    vraag: { en: 'Look at my letter. How many reindeer pull my sleigh?' },
    antwoord: '4',
    bravo: { en: 'Well done! That is the number of my letter.' },
    consigne: 'Notez 4 dans la case « letter ».',
    indices: ['Regardez le dessin en bas de la lettre.', 'Comptez les rennes devant le traîneau.'],
  },

  enigme1: {
    titel: 'The workshop',
    secours: '1111',
    ster: 'groen',
    consigne: 'Touchez chaque objet de l\'atelier.',
    // Les 12 objets et leur place dans l'atelier (x = de gauche à droite, y = de haut en bas, en %).
    // Jamais de stocking ici ! (Pour un autre groupe, l'objet qui manque prend la place du stocking.)
    objets: [
      { id: 'santa', x: 13, y: 22 }, { id: 'star', x: 38, y: 16 }, { id: 'bauble', x: 63, y: 24 }, { id: 'tree', x: 87, y: 20 },
      { id: 'elf', x: 20, y: 52 }, { id: 'candle', x: 45, y: 48 }, { id: 'bell', x: 68, y: 55 }, { id: 'scarf', x: 89, y: 50 },
      { id: 'reindeer', x: 13, y: 82 }, { id: 'present', x: 38, y: 84 }, { id: 'sleigh', x: 63, y: 80 }, { id: 'snowman', x: 87, y: 83 },
    ],
    ontbreekt: { en: 'Oh no! Something is missing in my workshop! What is missing? Look in your wordbook.' },
    antwoord: 'STOCKING',
    indices: ['Comparez l\'écran et le wordbook, objet par objet.', 'Cochez sur le papier chaque objet que vous voyez à l\'écran.'],
    // L'objet qui manque, pour chaque groupe. Son nombre de lettres ne doit pas être 3
    // (hat et egg sont aussi dans le wordbook sans être dans l'atelier). Jamais star ni tree : on les voit dans le bandeau.
    varianten: {
      B: { antwoord: 'REINDEER' },
      C: { antwoord: 'PRESENT' },
      D: { antwoord: 'SNOWMAN' },
      E: { antwoord: 'BAUBLE' },
      F: { antwoord: 'CANDLE' },
    },
  },

  enigme2: {
    titel: 'The elf\'s secret code',
    secours: '2222',
    ster: 'geel',
    dossier: 2,
    elf: { en: 'My secret code! Take the first letter.' },
    voorbeeld: 'car', // l'exemple : 🚗 car → C
    consigne: 'Trouvez le mot secret.',
    // Les 4 mots, un par un. « beelden » = les images de gauche à droite.
    // « pijl: true » = grande flèche ⬅️ : on lit de droite à gauche.
    // « woord » = l'image montrée quand le mot est trouvé ; « bravo » = ce qui est écrit à ce moment.
    mots: [
      { beelden: ['bus', 'elf', 'lion', 'lion'], antwoord: 'BELL', woord: 'bell' },
      { beelden: ['snowman', 'train', 'apple', 'reindeer'], antwoord: 'STAR', woord: 'star' },
      { beelden: ['taxi', 'ruler', 'egg', 'elf'], antwoord: 'TREE', woord: 'tree' },
      { beelden: ['egg', 'nose', 'orange'], pijl: true, antwoord: 'ONE', bravo: 'ONE = 1!',
        indices: ['Regardez la flèche au-dessus des images.', 'Lisez de droite à gauche.'] },
    ],
    indices: ['Cherchez chaque image dans le wordbook ou le code book.', 'Gardez seulement la première lettre de chaque mot.'],
    // Les 3 premiers mots changent pour chaque groupe ; le mot 4 (ONE, à l'envers) reste le même.
    varianten: {
      B: { mots: [
        { beelden: ['scissors', 'apple', 'nose', 'train', 'apple'], antwoord: 'SANTA', woord: 'santa' },
        { beelden: ['egg', 'lion', 'fish'], antwoord: 'ELF', woord: 'elf' },
        { beelden: ['book', 'elf', 'lion', 'lion'], antwoord: 'BELL', woord: 'bell' },
        { beelden: ['egg', 'nose', 'orange'], pijl: true, antwoord: 'ONE', bravo: 'ONE = 1!', indices: ['Regardez la flèche au-dessus des images.', 'Lisez de droite à gauche.'] },
      ] },
      C: { mots: [
        { beelden: ['train', 'reindeer', 'elf', 'egg'], antwoord: 'TREE', woord: 'tree' },
        { beelden: ['scissors', 'taxi', 'apple', 'ruler'], antwoord: 'STAR', woord: 'star' },
        { beelden: ['elf', 'lion', 'fish'], antwoord: 'ELF', woord: 'elf' },
        { beelden: ['egg', 'nose', 'orange'], pijl: true, antwoord: 'ONE', bravo: 'ONE = 1!', indices: ['Regardez la flèche au-dessus des images.', 'Lisez de droite à gauche.'] },
      ] },
      D: { mots: [
        { beelden: ['sleigh', 'tree', 'apple', 'reindeer'], antwoord: 'STAR', woord: 'star' },
        { beelden: ['bauble', 'egg', 'lion', 'lion'], antwoord: 'BELL', woord: 'bell' },
        { beelden: ['egg', 'lion', 'fish'], antwoord: 'ELF', woord: 'elf' },
        { beelden: ['egg', 'nose', 'orange'], pijl: true, antwoord: 'ONE', bravo: 'ONE = 1!', indices: ['Regardez la flèche au-dessus des images.', 'Lisez de droite à gauche.'] },
      ] },
      E: { mots: [
        { beelden: ['snowman', 'apple', 'nose', 'taxi', 'apple'], antwoord: 'SANTA', woord: 'santa' },
        { beelden: ['elf', 'lion', 'fish'], antwoord: 'ELF', woord: 'elf' },
        { beelden: ['scarf', 'train', 'apple', 'ruler'], antwoord: 'STAR', woord: 'star' },
        { beelden: ['egg', 'nose', 'orange'], pijl: true, antwoord: 'ONE', bravo: 'ONE = 1!', indices: ['Regardez la flèche au-dessus des images.', 'Lisez de droite à gauche.'] },
      ] },
      F: { mots: [
        { beelden: ['book', 'egg', 'lion', 'lion'], antwoord: 'BELL', woord: 'bell' },
        { beelden: ['taxi', 'reindeer', 'egg', 'egg'], antwoord: 'TREE', woord: 'tree' },
        { beelden: ['egg', 'lion', 'fish'], antwoord: 'ELF', woord: 'elf' },
        { beelden: ['egg', 'nose', 'orange'], pijl: true, antwoord: 'ONE', bravo: 'ONE = 1!', indices: ['Regardez la flèche au-dessus des images.', 'Lisez de droite à gauche.'] },
      ] },
    },
  },

  enigme3: {
    titel: 'Who gets which present?',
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
    cadeaus: ['train', 'ball', 'book', 'teddy'],
    aanwijzingen: [
      { en: 'The child with the green scarf gets no ball and no book.' },
      { en: 'Tom gets no train.' },
      { en: 'The child with the glasses gets the teddy.' },
      { en: 'The child with long hair gets no book.' },
    ],
    geen: 'no = ❌',
    oplossing: { Noor: 'teddy', Tom: 'book', Lina: 'ball', Sem: 'train' },
    fout: { en: 'Something is not right.' },
    indices: ['Commencez par l\'indice qui donne une réponse sûre.', 'Noor a des lunettes : elle reçoit le nounours. Barrez ce qui est impossible dans la grille.'],
    varianten: {
      B: {
        aanwijzingen: [{ en: 'The child with long hair gets the teddy.' }, { en: 'Sem gets no ball and no train.' }, { en: 'The child with the glasses gets no train.' }, { en: 'Tom gets no book.' }],
        oplossing: { Noor: 'ball', Tom: 'train', Lina: 'teddy', Sem: 'book' },
        indices: ['Commencez par l\'indice qui donne une réponse sûre.', 'Lina a les cheveux longs : elle reçoit le nounours. Barrez ce qui est impossible dans la grille.'],
      },
      C: {
        aanwijzingen: [{ en: 'The child with the blue hat gets the teddy.' }, { en: 'Noor gets no ball and no book.' }, { en: 'The child with the green scarf gets no book.' }, { en: 'Lina gets no train.' }],
        oplossing: { Noor: 'train', Tom: 'teddy', Lina: 'book', Sem: 'ball' },
        indices: ['Commencez par l\'indice qui donne une réponse sûre.', 'Tom a un bonnet bleu : il reçoit le nounours. Barrez ce qui est impossible dans la grille.'],
      },
      D: {
        aanwijzingen: [{ en: 'The child with the green scarf gets the teddy.' }, { en: 'Lina gets no ball and no book.' }, { en: 'The child with the glasses gets no ball.' }, { en: 'Tom gets no train.' }],
        oplossing: { Noor: 'book', Tom: 'ball', Lina: 'train', Sem: 'teddy' },
        indices: ['Commencez par l\'indice qui donne une réponse sûre.', 'Sem a une écharpe verte : il reçoit le nounours. Barrez ce qui est impossible dans la grille.'],
      },
      E: {
        aanwijzingen: [{ en: 'The child with the blue hat gets the ball.' }, { en: 'The child with long hair gets no train and no book.' }, { en: 'Sem gets no train.' }, { en: 'The child with the glasses gets no book.' }],
        oplossing: { Noor: 'train', Tom: 'ball', Lina: 'teddy', Sem: 'book' },
        indices: ['Commencez par l\'indice qui donne une réponse sûre.', 'Tom a un bonnet bleu : il reçoit le ballon. Barrez ce qui est impossible dans la grille.'],
      },
      F: {
        aanwijzingen: [{ en: 'The child with the glasses gets the ball.' }, { en: 'Tom gets no train and no book.' }, { en: 'The child with the green scarf gets no train.' }, { en: 'Lina gets no book.' }],
        oplossing: { Noor: 'ball', Tom: 'teddy', Lina: 'train', Sem: 'book' },
        indices: ['Commencez par l\'indice qui donne une réponse sûre.', 'Noor a des lunettes : elle reçoit le ballon. Barrez ce qui est impossible dans la grille.'],
      },
    },
  },

  enigme4: {
    titel: 'The lost reindeer',
    secours: '4444',
    ster: 'blauw',
    consigne: 'Trouvez le renne du Père Noël.',
    bericht: { en: 'Help! My favourite reindeer is lost. My reindeer has a red nose. It has a green scarf. It has no bell. Which stable is my reindeer in?' },
    // Les 8 stalles, dans l'ordre de l'écran. neus : rood ou zwart ; sjaal : groen, rood, blauw ou geen ; bel : ja ou nee (codes des dessins).
    stallen: [
      { label: 'two', neus: 'zwart', sjaal: 'groen', bel: 'nee' },
      { label: 'five', neus: 'rood', sjaal: 'groen', bel: 'ja' },
      { label: 'three', neus: 'rood', sjaal: 'rood', bel: 'nee' },
      { label: 'seven', neus: 'rood', sjaal: 'groen', bel: 'nee' },
      { label: 'nine', neus: 'rood', sjaal: 'blauw', bel: 'ja' },
      { label: 'eight', neus: 'zwart', sjaal: 'rood', bel: 'ja' },
      { label: 'six', neus: 'rood', sjaal: 'geen', bel: 'nee' },
      { label: 'four', neus: 'zwart', sjaal: 'groen', bel: 'ja' },
    ],
    antwoord: '7',
    indices: ['Barrez les rennes qui ne correspondent pas, un détail à la fois.', 'Attention : no bell = sans cloche.'],
    // Un autre renne pour chaque groupe (mêmes 8 stalles). getal = le chiffre de l'étoile bleue = le numéro de la stalle.
    varianten: {
      B: { bericht: { en: 'Help! My favourite reindeer is lost. My reindeer has a black nose. It has a red scarf. It has a bell. Which stable is my reindeer in?' }, antwoord: '8', getal: 8,
        indices: ['Barrez les rennes qui ne correspondent pas, un détail à la fois.', 'Attention : a bell = avec une cloche.'] },
      C: { bericht: { en: 'Help! My favourite reindeer is lost. My reindeer has a red nose. It has a blue scarf. It has a bell. Which stable is my reindeer in?' }, antwoord: '9', getal: 9,
        indices: ['Barrez les rennes qui ne correspondent pas, un détail à la fois.', 'Attention : a bell = avec une cloche.'] },
      D: { bericht: { en: 'Help! My favourite reindeer is lost. My reindeer has a black nose. It has a green scarf. It has no bell. Which stable is my reindeer in?' }, antwoord: '2', getal: 2 },
      E: { bericht: { en: 'Help! My favourite reindeer is lost. My reindeer has a red nose. It has a red scarf. It has no bell. Which stable is my reindeer in?' }, antwoord: '3', getal: 3 },
      F: { bericht: { en: 'Help! My favourite reindeer is lost. My reindeer has a black nose. It has a green scarf. It has a bell. Which stable is my reindeer in?' }, antwoord: '4', getal: 4,
        indices: ['Barrez les rennes qui ne correspondent pas, un détail à la fois.', 'Attention : a bell = avec une cloche.'] },
    },
  },

  enigme5: {
    titel: 'The word search',
    secours: '5555',
    ster: 'oranje',
    dossier: 5,
    zoek: { en: 'Find all the words. Then you find a number.' },
    fr: 'Trouvez tous les mots, puis un nombre.',
    // Une grille 12 × 12 par variante (donc par groupe), mots en →, ↓ et ↘, lettres au hasard ailleurs.
    // Fabriquées et vérifiées par tests/woordzoeker-noel.js (lancé avec DONNEES=depot/escape-noel-en-p3/donnees.js).
    grilles: {
      A: [
        'CKLZELFRCOTO',
        'BAUBLEWESRAG',
        'THNHLLSICLAD',
        'EJBDGWTNAMPA',
        'PEGGLWADRVRA',
        'SRNTZEREFTOS',
        'LNEBESZEAEJL',
        'NROSEETREEZE',
        'TRTWELLCHOLI',
        'EENLMNLMZALG',
        'EEIBDATTNBTH',
        'RSANTANUNHJV',
      ],
      // SANTA → 12,2 · TREE → 8,7 · SLEIGH ↓ 6,12 · HAT ↘ 9,9 · STAR ↓ 3,7 · REINDEER ↓ 1,8 · PRESENT ↘ 5,1 · ELF → 1,5 · BAUBLE → 2,1 · CANDLE ↘ 1,1 · EGG → 5,2 · BELL ↘ 7,4 · SNOWMAN ↘ 6,1 · SCARF ↓ 2,9
      B: [
        'PRESENTAOTSW',
        'SRSENHSCARFF',
        'TBELLEOUTDEA',
        'ACEIENBRGOHF',
        'RAPFNCOEARNL',
        'UNNEBDSSTNHA',
        'PDRLEAELERGO',
        'VLIFUBUEEBEE',
        'REHETMNBRIVE',
        'ASNOWMANLEGO',
        'LMIWTKVEEEUH',
        'ASANTAERARZK',
      ],
      // SANTA → 12,2 · ORANGE ↘ 3,7 · STAR ↓ 2,1 · REINDEER ↘ 2,2 · PRESENT → 1,1 · NOSE ↘ 4,6 · BAUBLE ↘ 6,5 · CANDLE ↓ 4,2 · BELL → 3,2 · SLEIGH ↘ 6,7 · ELF ↓ 6,4 · SCARF → 2,7 · TREE ↘ 6,9 · SNOWMAN → 10,2
      C: [
        'ZNTAXIRSBELL',
        'HWINDOWNLTHA',
        'RAHESROOZPBE',
        'HEBNPARWAMOB',
        'SNINLNLMNPAE',
        'MSBNSGAACFVP',
        'EATADEWNAZER',
        'CNERUEGVNEVE',
        'DTZLSBEODEZS',
        'LAEEFTLRLGME',
        'ISCARFAEENKN',
        'WSLEIGHRMGNT',
      ],
      // SANTA ↓ 6,2 · TAXI → 1,3 · SLEIGH → 12,2 · STAR ↘ 9,5 · WINDOW → 2,2 · REINDEER ↘ 3,1 · PRESENT ↓ 6,12 · BAUBLE ↘ 6,3 · ORANGE ↓ 2,6 · CANDLE ↓ 6,9 · BELL → 1,9 · SCARF → 11,2 · SNOWMAN ↓ 1,8 · ELF ↘ 8,3
      D: [
        'NESOVGNANDTF',
        'ESRLRSUWOJCP',
        'FNNOEATEEBAE',
        'BOZRBINAWLNZ',
        'EWNOULGGRZDE',
        'RMOSLLEHEVLB',
        'GATREEEVWSER',
        'ENMIFEHRLAZA',
        'DARSPRESENTE',
        'TPSCARFULTTA',
        'EBAUBLELJAKO',
        'TEGGINBELLOC',
      ],
      // SANTA ↓ 7,10 · ZEBRA ↓ 4,12 · SLEIGH ↘ 1,3 · STAR ↘ 2,6 · EGG → 12,2 · PRESENT → 9,5 · RULER ↘ 4,4 · BAUBLE → 11,2 · CANDLE ↓ 2,11 · ORANGE ↘ 1,4 · BELL → 12,7 · SCARF → 10,3 · SNOWMAN ↓ 2,2 · TREE → 7,3
      E: [
        'KTCRGUUDEGLP',
        'MSCPUBAUBLEL',
        'SCADKLJSTART',
        'AANIGEEEGGLC',
        'NRDSGLERTWLB',
        'TFLOSLEIGHDE',
        'AREROZIAOOEL',
        'IUATSNOWMANL',
        'EJKIPFNHBEIS',
        'LPBNNVSAAIMO',
        'FUJSARNUFTTA',
        'MJDLPRESENTV',
      ],
      // SANTA ↓ 3,1 · TRAIN ↘ 6,1 · SLEIGH → 6,5 · STAR → 3,8 · HAT ↘ 9,8 · PRESENT → 12,5 · RULER ↘ 1,4 · BAUBLE → 2,6 · EGG → 4,8 · CANDLE ↓ 2,3 · BELL ↓ 5,12 · ELF ↓ 9,1 · SCARF ↓ 2,2 · SNOWMAN → 8,5
      F: [
        'JPREETCSCARF',
        'FRRSTARBELLG',
        'ERDEHESNABLS',
        'ELBSSNTIRAHM',
        'LCFLTEIMEURS',
        'SOAIESNDIBLD',
        'SLRNCLBTNLWS',
        'NAEADATSDEIN',
        'AWLINLBAELNR',
        'KCHOGGENESDB',
        'TREECHETREON',
        'TNSNOWMANRWP',
      ],
      // SANTA ↓ 8,8 · TREE → 11,1 · SLEIGH ↘ 6,1 · STAR → 2,4 · WINDOW ↓ 7,11 · REINDEER ↓ 4,9 · PRESENT ↘ 1,2 · BAUBLE ↓ 3,10 · ELF ↘ 3,1 · CANDLE ↘ 5,2 · ORANGE ↘ 6,2 · BELL → 2,8 · SCARF → 1,8 · SNOWMAN → 12,3
    },
    // Les 14 mots, dans l'ordre des images de la feuille. Les mots à étoile (★1 à ★5) : leurs premières lettres donnent la réponse.
    mots: ['SANTA', 'TREE', 'SLEIGH', 'HAT', 'STAR', 'REINDEER', 'PRESENT', 'ELF', 'BAUBLE', 'CANDLE', 'EGG', 'BELL', 'SNOWMAN', 'SCARF'],
    etoiles: ['TREE', 'HAT', 'REINDEER', 'ELF', 'EGG'],
    antwoord: 'THREE',
    bravo: 'THREE = 3!',
    indices: ['Regardez bien les mots avec une étoile ★.', 'Prenez la première lettre des mots ★1 à ★5.'],
    // Un autre nombre pour chaque groupe : d'autres mots à étoile. getal = le chiffre de l'étoile orange.
    varianten: {
      B: { mots: ['SANTA', 'ORANGE', 'STAR', 'REINDEER', 'PRESENT', 'NOSE', 'BAUBLE', 'CANDLE', 'BELL', 'SLEIGH', 'ELF', 'SCARF', 'TREE', 'SNOWMAN'],
        etoiles: ['ORANGE', 'NOSE', 'ELF'], antwoord: 'ONE', bravo: 'ONE = 1!', getal: 1,
        indices: ['Regardez bien les mots avec une étoile ★.', 'Prenez la première lettre des mots ★1 à ★3.'] },
      C: { mots: ['SANTA', 'TAXI', 'SLEIGH', 'STAR', 'WINDOW', 'REINDEER', 'PRESENT', 'BAUBLE', 'ORANGE', 'CANDLE', 'BELL', 'SCARF', 'SNOWMAN', 'ELF'],
        etoiles: ['TAXI', 'WINDOW', 'ORANGE'], antwoord: 'TWO', bravo: 'TWO = 2!', getal: 2,
        indices: ['Regardez bien les mots avec une étoile ★.', 'Prenez la première lettre des mots ★1 à ★3.'] },
      D: { mots: ['SANTA', 'ZEBRA', 'SLEIGH', 'STAR', 'EGG', 'PRESENT', 'RULER', 'BAUBLE', 'CANDLE', 'ORANGE', 'BELL', 'SCARF', 'SNOWMAN', 'TREE'],
        etoiles: ['ZEBRA', 'EGG', 'RULER', 'ORANGE'], antwoord: 'ZERO', bravo: 'ZERO = 0!', getal: 0,
        indices: ['Regardez bien les mots avec une étoile ★.', 'Prenez la première lettre des mots ★1 à ★4.'] },
      E: { mots: ['SANTA', 'TRAIN', 'SLEIGH', 'STAR', 'HAT', 'PRESENT', 'RULER', 'BAUBLE', 'EGG', 'CANDLE', 'BELL', 'ELF', 'SCARF', 'SNOWMAN'],
        etoiles: ['TRAIN', 'HAT', 'RULER', 'EGG', 'ELF'], antwoord: 'THREE', bravo: 'THREE = 3!', getal: 3 },
      F: { mots: ['SANTA', 'TREE', 'SLEIGH', 'STAR', 'WINDOW', 'REINDEER', 'PRESENT', 'BAUBLE', 'ELF', 'CANDLE', 'ORANGE', 'BELL', 'SCARF', 'SNOWMAN'],
        etoiles: ['TREE', 'WINDOW', 'ORANGE'], antwoord: 'TWO', bravo: 'TWO = 2!', getal: 2,
        indices: ['Regardez bien les mots avec une étoile ★.', 'Prenez la première lettre des mots ★1 à ★3.'] },
    },
  },

  enigme6: {
    titel: 'Santa\'s map',
    secours: '6666',
    ster: 'paars',
    dossier: 6,
    elfje: { en: 'The little elf wrote down the way… but the numbers are secret!' },
    // richting : rechts ➡️, links ⬅️, onder ⬇️, boven ⬆️
    // Le nom anglais d'un objet a parfois une autre longueur qu'en néerlandais (bell 4, bel 3) : les chemins sont refaits.
    etappes: [
      { vraag: { en: 'How many reindeer pull my sleigh?' }, antwoord: '4', richting: 'rechts' },
      { vraag: { en: 'eight – seven = ?' }, antwoord: '1', richting: 'onder' },
      { vraag: { en: 'Count the red baubles.' }, antwoord: '3', richting: 'links', sapin: true },
      { vraag: { en: 'Ding dong! Who am I?' }, keuze: ['bell', 'star', 'candle', 'sleigh'], goed: 'bell',
        vraag2: { en: 'Count the letters of my name.' }, antwoord: '4', richting: 'onder' },
    ],
    vraag: { en: 'Which house do you arrive at? What number is on the door?' },
    antwoord: '8',
    // Le plan papier 6 × 6 : maisons (rangée, colonne, chiffre sur la porte). Départ : le sleigh en (1,1).
    huizen: [[6, 2, 8], [4, 2, 5], [6, 1, 1], [6, 5, 3], [2, 6, 6], [5, 4, 4]],
    indices: ['Ne comptez pas la case où vous êtes.', 'Vérifiez chaque étape avec votre doigt sur le plan.'],
    // Le même plan, un autre chemin et une autre maison pour chaque groupe. getal = le chiffre de l'étoile violette = la maison.
    varianten: {
      B: { antwoord: '5', getal: 5, etappes: [
        { vraag: { en: 'How many reindeer pull my sleigh?' }, antwoord: '4', richting: 'rechts' },
        { vraag: { en: 'seven – six = ?' }, antwoord: '1', richting: 'rechts' },
        { vraag: { en: 'Count the red baubles.' }, antwoord: '3', richting: 'onder', sapin: true },
        { vraag: { en: 'I shine at the top of the Christmas tree. Who am I?' }, keuze: ['bell', 'star', 'candle', 'sleigh'], goed: 'star',
          vraag2: { en: 'Count the letters of my name.' }, antwoord: '4', richting: 'links' },
      ] },
      C: { antwoord: '1', getal: 1, etappes: [
        { vraag: { en: 'How many reindeer pull my sleigh?' }, antwoord: '4', richting: 'onder' },
        { vraag: { en: 'three – one = ?' }, antwoord: '2', richting: 'boven' },
        { vraag: { en: 'Count the blue baubles.' }, antwoord: '1', richting: 'boven', sapin: true },
        { vraag: { en: 'Ding dong! Who am I?' }, keuze: ['bell', 'star', 'candle', 'sleigh'], goed: 'bell',
          vraag2: { en: 'Count the letters of my name.' }, antwoord: '4', richting: 'onder' },
      ] },
      D: { antwoord: '3', getal: 3, etappes: [
        { vraag: { en: 'How many reindeer pull my sleigh?' }, antwoord: '4', richting: 'rechts' },
        { vraag: { en: 'four – one = ?' }, antwoord: '3', richting: 'onder' },
        { vraag: { en: 'Count the green baubles.' }, antwoord: '2', richting: 'boven', sapin: true },
        { vraag: { en: 'Ding dong! Who am I?' }, keuze: ['bell', 'star', 'candle', 'sleigh'], goed: 'bell',
          vraag2: { en: 'Count the letters of my name.' }, antwoord: '4', richting: 'onder' },
      ] },
      E: { antwoord: '6', getal: 6, etappes: [
        { vraag: { en: 'How many reindeer pull my sleigh?' }, antwoord: '4', richting: 'onder' },
        { vraag: { en: 'five – two = ?' }, antwoord: '3', richting: 'boven' },
        { vraag: { en: 'Count the blue baubles.' }, antwoord: '1', richting: 'rechts', sapin: true },
        { vraag: { en: 'Ding dong! Who am I?' }, keuze: ['bell', 'star', 'candle', 'sleigh'], goed: 'bell',
          vraag2: { en: 'Count the letters of my name.' }, antwoord: '4', richting: 'rechts' },
      ] },
      F: { antwoord: '4', getal: 4, etappes: [
        { vraag: { en: 'How many reindeer pull my sleigh?' }, antwoord: '4', richting: 'rechts' },
        { vraag: { en: 'six – three = ?' }, antwoord: '3', richting: 'links' },
        { vraag: { en: 'Count the green baubles.' }, antwoord: '2', richting: 'rechts', sapin: true },
        { vraag: { en: 'I shine at the top of the Christmas tree. Who am I?' }, keuze: ['bell', 'star', 'candle', 'sleigh'], goed: 'star',
          vraag2: { en: 'Count the letters of my name.' }, antwoord: '4', richting: 'onder' },
      ] },
    },
  },

  finale: {
    titel: 'The treasure chest',
    secours: '7777',
    // Le message du téléphone pour chaque variante, et les étoiles qu'il cite, dans l'ordre.
    // Le code = le chiffre de la lettre (4), puis les chiffres de ces étoiles.
    berichten: {
      A: { en: 'Ho ho ho! My code: first the number of my letter. Then the blue star, then the yellow star and then the red star.', sterren: ['blauw', 'geel', 'rood'] },
      B: { en: 'Ho ho ho! My code: first the number of my letter. Then the purple star, then the orange star and then the green star.', sterren: ['paars', 'oranje', 'groen'] },
      C: { en: 'Ho ho ho! My code: first the number of my letter. Then the red star, then the purple star and then the blue star.', sterren: ['rood', 'paars', 'blauw'] },
      D: { en: 'Ho ho ho! My code: first the number of my letter. Then the green star, then the red star and then the orange star.', sterren: ['groen', 'rood', 'oranje'] },
      E: { en: 'Ho ho ho! My code: first the number of my letter. Then the yellow star, then the blue star and then the purple star.', sterren: ['geel', 'blauw', 'paars'] },
      F: { en: 'Ho ho ho! My code: first the number of my letter. Then the orange star, then the green star and then the yellow star.', sterren: ['oranje', 'groen', 'geel'] },
    },
    victoire: { en: 'You did it! Merry Christmas!' },
    diplome: 'Montrez cet écran à Mr Noé.',
    indices: ['Regardez votre star card : chaque étoile a un chiffre.', 'N\'utilisez que les étoiles citées, dans l\'ordre.'],
  },
};
