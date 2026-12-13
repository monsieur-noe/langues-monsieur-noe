// =====================================================================
// ESCAPE GAME DE NOËL EN ANGLAIS, P6, SUR TABLETTE « Santa's Big Riddle » : LE FICHIER DE DONNÉES
// =====================================================================
// Demandé le 2026-12-13 : la version P5-P6 néerlandaise (de vraies énigmes), en anglais et sur tablette.
// La tablette vérifie chaque réponse ; sur papier : la star card, le glossaire et la feuille de brouillon.
// Mêmes règles que ../escape-noel/donnees.js :
//  - Changez seulement le texte ENTRE les guillemets '…' ; une apostrophe s'écrit \'.
//  - Gardez les virgules en fin de ligne. Les lignes qui commencent par // sont des explications.
// Chaque groupe (A à F) a ses propres réponses. Après une modification :
//   node tests/escape-en-p6.test.js vérifie que chaque énigme a une seule solution.
// =====================================================================

export const EN = {

  // Adresse du jeu en ligne : elle est écrite dans les codes QR.
  adresse: 'https://monsieur-noe.github.io/langues-monsieur-noe/escape-noel-en-p6/',
  // Code de la page enseignant et du bouton 🔑 (le même que la version néerlandaise).
  pin: '2512',
  // Mot secret du diplôme, à la fin du jeu.
  motSecret: 'REINDEER',

  // Les groupes : mêmes images que la version néerlandaise (dessin provisoire = emoji).
  groupes: [
    { naam: 'Team Star', beeld: 'ster', emoji: '⭐', variante: 'A' },
    { naam: 'Team Bell', beeld: 'bel', emoji: '🔔', variante: 'B' },
    { naam: 'Team Sleigh', beeld: 'slee', emoji: '🛷', variante: 'C' },
    { naam: 'Team Candle', beeld: 'kaars', emoji: '🕯️', variante: 'D' },
    { naam: 'Team Elf', beeld: 'elf', emoji: '🧝', variante: 'E' },
    { naam: 'Team Snowman', beeld: 'sneeuwman', emoji: '⛄', variante: 'F' },
  ],

  // Les étoiles : nom anglais (affiché) et chiffre de chaque groupe. Riddle 1 = green … riddle 6 = purple.
  // (Les clés groen, geel… sont celles de la version néerlandaise : elles donnent la couleur.)
  kleuren: { groen: 'green', geel: 'yellow', rood: 'red', blauw: 'blue', oranje: 'orange', paars: 'purple' },
  sterren: {
    A: { groen: 3, geel: 7, rood: 1, blauw: 5, oranje: 2, paars: 6 },
    B: { groen: 6, geel: 2, rood: 8, blauw: 4, oranje: 9, paars: 1 },
    C: { groen: 5, geel: 9, rood: 3, blauw: 7, oranje: 1, paars: 4 },
    D: { groen: 1, geel: 4, rood: 6, blauw: 2, oranje: 8, paars: 7 },
    E: { groen: 7, geel: 3, rood: 2, blauw: 9, oranje: 5, paars: 8 },
    F: { groen: 2, geel: 8, rood: 5, blauw: 6, oranje: 4, paars: 3 },
  },

  // Messages communs
  fout: 'Pas encore. Essayez encore !',
  hulpKnop: 'Santa\'s help',
  hulpOp: 'Ask Mr Noé!',
  sterBericht: { en: 'Write the number on your star card!', fr: 'Notez le chiffre sur votre star card.' },
  rollen: {
    titel: 'Change roles!',
    fr: 'Changez de rôle.',
    lijst: [
      { icoon: '🖐️', en: 'The tablet holder', fr: 'touche l\'écran' },
      { icoon: '📖', en: 'The reader', fr: 'lit à voix haute' },
      { icoon: '✏️', en: 'The writer', fr: 'note sur la star card et le brouillon' },
      { icoon: '🔍', en: 'The checker', fr: 'vérifie avec le glossaire' },
    ],
    uitleg: 'Chaque énigme donne une étoile avec un chiffre. Notez-le sur votre star card.',
  },

  // =================================================================
  // LES ÉTAPES, dans l'ordre. « secours » = le code de secours (bouton 🔑, page enseignant).
  // =================================================================

  // ---------- The letter : la première lettre de chaque phrase donne un nombre (acrostiche) ----------
  letter: {
    titel: 'Santa\'s letter',
    secours: '7000',
    vraag: 'My letter hides a secret number. What number?',
    varianten: {
      A: { getal: 5, zinnen: ['Friends, I need your help!', 'I am Santa Claus and I have a big problem.', 'Very bad news: my chest of presents is locked!', 'Elves hid the code in six riddles.'] },
      B: { getal: 9, zinnen: ['No presents this year? Oh no!', 'I can\'t open my chest of presents.', 'Naughty elves hid the code in six riddles.', 'Every riddle gives you a star.'] },
      C: { getal: 6, zinnen: ['Santa needs your help, children!', 'In my workshop, the elves hid the code of my chest.', 'Xmas is in danger: no code, no presents!'] },
      D: { getal: 2, zinnen: ['There is a big problem at the North Pole.', 'We can\'t open the chest of presents.', 'Only you can find the code in the six riddles!'] },
      E: { getal: 4, zinnen: ['From the North Pole, hello children!', 'Oh no, my chest of presents is locked.', 'Under the snow? In the sleigh? Where is the code?', 'Riddles! The elves hid the code in six riddles.'] },
      F: { getal: 8, zinnen: ['Elves are funny, but today they are naughty!', 'In six riddles, they hid the code of my chest.', 'Good children can find it.', 'Help me, please!', 'Thank you!'] },
    },
    indices: ['La lettre cache un nombre écrit en anglais.', 'Lisez seulement la première lettre de chaque phrase, de haut en bas.'],
  },

  // ---------- Riddle 1 : le code secret (chaque lettre est décalée dans l'alphabet) ----------
  // « key » = le décalage, réponse à la question ; « message » = le message en clair (l'écran le montre codé).
  riddle1: {
    titel: 'The elf\'s secret code',
    secours: '7111',
    ster: 'groen',
    uitleg: 'Every letter moves a few places in the alphabet. After Z, go back to A.',
    voorbeeld: { key: 1, message: 'HELLO' }, // à l'écran : IFMMP → HELLO
    varianten: {
      A: { vraag: 'How many legs does a reindeer have?', key: 4, message: 'MERRY CHRISTMAS' },
      B: { vraag: 'How many days are in a week?', key: 7, message: 'HAPPY NEW YEAR' },
      C: { vraag: 'How many fingers are on one hand?', key: 5, message: 'HOT CHOCOLATE' },
      D: { vraag: 'How many wheels does a bike have?', key: 2, message: 'SNOW AND ICE' },
      E: { vraag: 'How many colours are on the flag of Belgium?', key: 3, message: 'SANTA IS SLEEPING' },
      F: { vraag: 'How many faces does a dice have?', key: 6, message: 'THE ELF IS LAUGHING' },
    },
    indices: ['D\'abord la clé (key) : la réponse à la question est un nombre.', 'Reculez chaque lettre de ce nombre de places dans l\'alphabet (avant A, on revient à Z).'],
  },

  // ---------- Riddle 2 : 4 lutins, 4 pays, 4 cadeaux (grille de logique sur la feuille de brouillon) ----------
  // solution : lutin → [pays, cadeau]. Une seule solution pour chaque groupe (vérifié par le test).
  riddle2: {
    titel: 'Who goes where?',
    secours: '7222',
    ster: 'geel',
    elves: ['Pip', 'Lou', 'Ben', 'Fay'],
    countries: ['Belgium', 'France', 'Spain', 'Germany'],
    presents: ['train', 'ball', 'book', 'bike'],
    emoji: { train: '🚂', ball: '⚽', book: '📖', bike: '🚲' },
    vraag: 'Where does every elf go? What does every elf bring?',
    varianten: {
      A: { clues: ['The bike does not go to Spain.', 'Lou brings the bike.', 'Ben does not go to Spain.', 'The elf who goes to Germany brings the ball.', 'Fay does not bring the train.', 'Lou does not go to France.', 'Pip does not bring the train.', 'Fay does not go to Spain.'],
        solution: { Pip: ['Spain', 'book'], Lou: ['Belgium', 'bike'], Ben: ['France', 'train'], Fay: ['Germany', 'ball'] } },
      B: { clues: ['Ben does not go to France.', 'Ben does not go to Spain.', 'The train does not go to Germany.', 'The elf who goes to France brings the bike.', 'The train does not go to Spain.', 'The book does not go to Spain.', 'Pip brings the book.', 'Fay does not bring the bike.'],
        solution: { Pip: ['Germany', 'book'], Lou: ['France', 'bike'], Ben: ['Belgium', 'train'], Fay: ['Spain', 'ball'] } },
      C: { clues: ['Pip goes to Belgium.', 'Ben does not bring the train.', 'The book does not go to France.', 'Pip brings the ball.', 'Lou brings the book.', 'The book does not go to Spain.', 'The bike does not go to Spain.'],
        solution: { Pip: ['Belgium', 'ball'], Lou: ['Germany', 'book'], Ben: ['France', 'bike'], Fay: ['Spain', 'train'] } },
      D: { clues: ['Ben does not bring the book.', 'Pip does not bring the book.', 'Lou brings the ball.', 'The train does not go to France.', 'Pip does not bring the train.', 'Ben does not go to Belgium.', 'The elf who goes to Germany brings the book.', 'The ball does not go to Belgium.'],
        solution: { Pip: ['Belgium', 'bike'], Lou: ['France', 'ball'], Ben: ['Spain', 'train'], Fay: ['Germany', 'book'] } },
      E: { clues: ['Lou goes to France.', 'The elf who goes to France brings the ball.', 'The bike does not go to Spain.', 'Fay does not bring the book.', 'The elf who goes to Germany brings the book.', 'Pip brings the train.'],
        solution: { Pip: ['Spain', 'train'], Lou: ['France', 'ball'], Ben: ['Germany', 'book'], Fay: ['Belgium', 'bike'] } },
      F: { clues: ['The elf who goes to France brings the ball.', 'Fay goes to Germany.', 'Ben goes to France.', 'The elf who goes to Germany brings the bike.', 'Lou brings the train.', 'Pip does not go to Belgium.'],
        solution: { Pip: ['Spain', 'book'], Lou: ['Belgium', 'train'], Ben: ['France', 'ball'], Fay: ['Germany', 'bike'] } },
    },
    indices: ['Utilisez la grille de la feuille de brouillon : ✓ = oui, ✗ = non. Une ✓ dans une case = des ✗ dans toute sa ligne et sa colonne.', 'Utilisez les deux grilles ensemble : ce que vous savez du pays vous aide pour le cadeau.'],
  },

  // ---------- Riddle 3 : l'intrus (remplace les horloges, pas encore vues : décidé le 2026-12-13) ----------
  // Dans chaque ligne, un mot n'est pas de la même famille (« odd ») ; leurs premières lettres donnent le mot.
  // famille = la famille des 3 autres mots (pour le test et la fiche solutions).
  riddle3: {
    titel: 'The odd one out',
    secours: '7333',
    ster: 'rood',
    uitleg: 'In every line, one word is the odd one out. Take its first letter.',
    varianten: {
      A: { woord: 'STAR', lignes: [
        { famille: 'colours', mots: ['red', 'blue', 'sheep', 'green'], odd: 'sheep' },
        { famille: 'animals', mots: ['cat', 'dog', 'ten', 'horse'], odd: 'ten' },
        { famille: 'numbers', mots: ['one', 'apple', 'two', 'three'], odd: 'apple' },
        { famille: 'clothes', mots: ['hat', 'scarf', 'coat', 'rabbit'], odd: 'rabbit' }] },
      B: { woord: 'BELL', lignes: [
        { famille: 'numbers', mots: ['four', 'five', 'bread', 'six'], odd: 'bread' },
        { famille: 'colours', mots: ['pink', 'black', 'white', 'egg'], odd: 'egg' },
        { famille: 'animals', mots: ['rabbit', 'leg', 'mouse', 'fish'], odd: 'leg' },
        { famille: 'food', mots: ['banana', 'cheese', 'lion', 'cake'], odd: 'lion' }] },
      C: { woord: 'SNOW', lignes: [
        { famille: 'food', mots: ['bread', 'scarf', 'cheese', 'milk'], odd: 'scarf' },
        { famille: 'body', mots: ['head', 'hand', 'nine', 'ear'], odd: 'nine' },
        { famille: 'transport', mots: ['owl', 'car', 'bus', 'train'], odd: 'owl' },
        { famille: 'colours', mots: ['pink', 'wolf', 'brown', 'grey'], odd: 'wolf' }] },
      D: { woord: 'TREE', lignes: [
        { famille: 'animals', mots: ['cow', 'pig', 'train', 'bird'], odd: 'train' },
        { famille: 'food', mots: ['cake', 'rabbit', 'egg', 'banana'], odd: 'rabbit' },
        { famille: 'numbers', mots: ['seven', 'eight', 'two', 'ear'], odd: 'ear' },
        { famille: 'clothes', mots: ['elephant', 'coat', 'boots', 'hat'], odd: 'elephant' }] },
      E: { woord: 'COLD', lignes: [
        { famille: 'colours', mots: ['green', 'purple', 'cat', 'blue'], odd: 'cat' },
        { famille: 'school', mots: ['pen', 'one', 'ruler', 'book'], odd: 'one' },
        { famille: 'family', mots: ['mum', 'dad', 'sister', 'leg'], odd: 'leg' },
        { famille: 'transport', mots: ['dog', 'bus', 'plane', 'boat'], odd: 'dog' }] },
      F: { woord: 'HOME', lignes: [
        { famille: 'numbers', mots: ['three', 'nine', 'hat', 'ten'], odd: 'hat' },
        { famille: 'animals', mots: ['fish', 'sheep', 'mouse', 'one'], odd: 'one' },
        { famille: 'colours', mots: ['white', 'milk', 'black', 'pink'], odd: 'milk' },
        { famille: 'body', mots: ['nose', 'mouth', 'egg', 'eye'], odd: 'egg' }] },
    },
    indices: ['Trouvez la famille de chaque ligne (couleurs, animaux, nombres…) avec le glossaire.', 'Prenez la première lettre de chaque intrus, de la ligne 1 à la ligne 4.'],
  },

  // ---------- Riddle 4 : le voyage du traîneau sur la carte (north, south, east, west) ----------
  // Carte de 6 rangées × 7 colonnes ; départ au pôle Nord. pays : [rangée, colonne]. On ne compte pas la case de départ.
  // nom = le nom écrit dans la case de la carte.
  riddle4: {
    titel: 'The sleigh\'s journey',
    secours: '7444',
    ster: 'blauw',
    start: [1, 4],
    countries: {
      'the United Kingdom': { plek: [2, 2], nom: 'UK', language: 'ENGLISH' },
      'the Netherlands': { plek: [3, 4], nom: 'Netherlands', language: 'DUTCH' },
      Belgium: { plek: [4, 4], nom: 'Belgium', language: '' },
      Germany: { plek: [4, 5], nom: 'Germany', language: 'GERMAN' },
      France: { plek: [5, 3], nom: 'France', language: 'FRENCH' },
      Spain: { plek: [6, 2], nom: 'Spain', language: 'SPANISH' },
      China: { plek: [3, 7], nom: 'China', language: 'CHINESE' },
    },
    vraag: 'Where does the sleigh land? Touch the country on the map.',
    vraag2: 'What language do people speak there?',
    // stages : [direction, nombre de cases en lettres]
    varianten: {
      A: { country: 'the Netherlands', stages: [['west', 'three'], ['south', 'three'], ['north', 'one'], ['east', 'three']] },
      B: { country: 'France', stages: [['west', 'two'], ['south', 'three'], ['east', 'one'], ['south', 'one']] },
      C: { country: 'Spain', stages: [['west', 'one'], ['south', 'two'], ['west', 'one'], ['south', 'three']] },
      D: { country: 'Germany', stages: [['east', 'two'], ['south', 'four'], ['west', 'one'], ['north', 'one']] },
      E: { country: 'the United Kingdom', stages: [['east', 'two'], ['south', 'four'], ['west', 'four'], ['north', 'three']] },
      F: { country: 'China', stages: [['east', 'two'], ['south', 'three'], ['north', 'one'], ['east', 'one']] },
    },
    indices: ['Rose des vents : north = en haut, south = en bas, east = à droite, west = à gauche.', 'Ne comptez pas la case où se trouve le traîneau. Suivez le voyage au crayon sur la carte de la feuille de brouillon.'],
  },

  // ---------- Riddle 5 : les mots mélangés ; les lettres des cases numérotées donnent un mot ----------
  // word = le mot à retrouver (dans le glossaire) ; mixed = les lettres mélangées ; place = la lettre gardée (1 = 1re lettre).
  riddle5: {
    titel: 'The elf\'s letters',
    secours: '7555',
    ster: 'oranje',
    uitleg: 'The elf mixed up the letters. Find the words in your glossary.',
    varianten: {
      A: { answer: 'WINTER', words: [{ word: 'snow', mixed: 'OWSN', place: 4 }, { word: 'pig', mixed: 'GIP', place: 2 }, { word: 'candle', mixed: 'LANDEC', place: 3 }, { word: 'star', mixed: 'TRAS', place: 2 }, { word: 'sheep', mixed: 'PEESH', place: 3 }, { word: 'reindeer', mixed: 'NEEDRIER', place: 1 }] },
      B: { answer: 'CANDLE', words: [{ word: 'cake', mixed: 'KECA', place: 1 }, { word: 'hat', mixed: 'THA', place: 2 }, { word: 'snowman', mixed: 'MOWSNAN', place: 2 }, { word: 'bread', mixed: 'DERAB', place: 5 }, { word: 'wolf', mixed: 'OWFL', place: 3 }, { word: 'bell', mixed: 'LLEB', place: 2 }] },
      C: { answer: 'SLEIGH', words: [{ word: 'sock', mixed: 'KOCS', place: 1 }, { word: 'owl', mixed: 'LWO', place: 3 }, { word: 'egg', mixed: 'GGE', place: 1 }, { word: 'bike', mixed: 'KIEB', place: 2 }, { word: 'dog', mixed: 'OGD', place: 3 }, { word: 'horse', mixed: 'ROSHE', place: 1 }] },
      D: { answer: 'COOKIE', words: [{ word: 'coat', mixed: 'TOAC', place: 1 }, { word: 'boots', mixed: 'STOOB', place: 2 }, { word: 'dog', mixed: 'GDO', place: 2 }, { word: 'key', mixed: 'YEK', place: 1 }, { word: 'fish', mixed: 'SHIF', place: 2 }, { word: 'elf', mixed: 'FLE', place: 1 }] },
      E: { answer: 'SWEETS', words: [{ word: 'sun', mixed: 'NUS', place: 1 }, { word: 'white', mixed: 'TEWHI', place: 1 }, { word: 'ear', mixed: 'REA', place: 1 }, { word: 'tree', mixed: 'ETER', place: 4 }, { word: 'cat', mixed: 'TAC', place: 3 }, { word: 'bus', mixed: 'SBU', place: 3 }] },
      F: { answer: 'TINSEL', words: [{ word: 'train', mixed: 'NIRTA', place: 1 }, { word: 'milk', mixed: 'KLIM', place: 2 }, { word: 'nine', mixed: 'EINN', place: 1 }, { word: 'scarf', mixed: 'FRACS', place: 1 }, { word: 'sheep', mixed: 'HESEP', place: 3 }, { word: 'candle', mixed: 'DENLAC', place: 5 }] },
    },
    indices: ['Chaque mot mélangé est un mot du glossaire qui a exactement ces lettres.', 'Gardez la lettre de la case numérotée de chaque mot, dans l\'ordre 1, 2, 3…'],
  },

  // ---------- Riddle 6 : les calculs en images ; la réponse s'écrit en anglais ----------
  // L'écran calcule les sommes. Question : present + bell + star + star.
  riddle6: {
    titel: 'Santa\'s sums',
    secours: '7666',
    ster: 'paars',
    vraag: 'Write the answer in English.',
    varianten: {
      A: { present: 4, bell: 3, star: 6, answer: 'NINETEEN' },
      B: { present: 5, bell: 2, star: 4, answer: 'FIFTEEN' },
      C: { present: 3, bell: 5, star: 4, answer: 'SIXTEEN' },
      D: { present: 6, bell: 1, star: 5, answer: 'SEVENTEEN' },
      E: { present: 2, bell: 4, star: 3, answer: 'TWELVE' },
      F: { present: 3, bell: 2, star: 4, answer: 'THIRTEEN' },
    },
    indices: ['Commencez par la première ligne : trois cadeaux identiques.', 'Remplacez ensuite ce que vous connaissez dans la ligne suivante.'],
  },

  // ---------- The chest : le message du téléphone décrit les étoiles par leur couleur ----------
  // Le code = le nombre de la lettre, puis les chiffres des 3 étoiles décrites, dans l'ordre.
  chest: {
    titel: 'The chest',
    secours: '7777',
    varianten: {
      A: { sterren: ['blauw', 'groen', 'rood'], message: 'Ho ho ho! My code has four numbers. First, the number of my letter. Then the star with the colour of the sky. Then the star with the colour of yellow and blue together. And then the star with the colour of the nose of my reindeer Rudolph.' },
      B: { sterren: ['oranje', 'paars', 'geel'], message: 'Ho ho ho! My code has four numbers. First, the number of my letter. Then the star with the colour of a carrot. Then the star with the colour of red and blue together. And then the star with the colour of the sun.' },
      C: { sterren: ['rood', 'oranje', 'groen'], message: 'Ho ho ho! My code has four numbers. First, the number of my letter. Then the star with the colour of my suit. Then the star with the colour of red and yellow together. And then the star with the colour of a Christmas tree.' },
      D: { sterren: ['paars', 'blauw', 'geel'], message: 'Ho ho ho! My code has four numbers. First, the number of my letter. Then the star with the colour of red and blue together. Then the star with the colour of the sky. And then the star with the colour of a banana.' },
      E: { sterren: ['groen', 'rood', 'oranje'], message: 'Ho ho ho! My code has four numbers. First, the number of my letter. Then the star with the colour of yellow and blue together. Then the star with the colour of the nose of my reindeer Rudolph. And then the star with the colour of a carrot.' },
      F: { sterren: ['geel', 'paars', 'blauw'], message: 'Ho ho ho! My code has four numbers. First, the number of my letter. Then the star with the colour of the sun. Then the star with the colour of red and blue together. And then the star with the colour of the sky.' },
    },
    victoire: 'Ho ho ho! You opened my chest! Thank you! Merry Christmas!',
    diplome: 'Montrez votre diplôme à Mr Noé.',
    indices: ['Chaque phrase décrit une couleur : cherchez les mots dans le glossaire.', 'Le code : le nombre de la lettre, puis les chiffres des étoiles, dans l\'ordre du message.'],
  },

  // ---------- The glossary (anglais → français), par thème : imprimé (3 feuilles par groupe : thèmes 1 à 3, 4 et 5, 6) ----------
  // [mot anglais, traduction, dessin provisoire (facultatif)]
  glossary: [
    { thema: 'Christmas', woorden: [
      ['Santa Claus', 'le Père Noël', '🎅'], ['the Christmas tree', 'le sapin de Noël', '🎄'], ['the tree', 'l\'arbre', '🌳'], ['the star', 'l\'étoile', '⭐'],
      ['the snow', 'la neige', '❄️'], ['the snowman', 'le bonhomme de neige', '⛄'], ['the reindeer', 'le renne (les rennes)', '🦌'], ['the sleigh', 'le traîneau', '🛷'],
      ['the elf (the elves)', 'le lutin (les lutins)', '🧝'], ['the present', 'le cadeau', '🎁'], ['the candle', 'la bougie', '🕯️'], ['the bell', 'la cloche', '🔔'],
      ['the chest', 'le coffre', '🧰'], ['the key', 'la clé', '🔑'], ['the letter', 'la lettre', '✉️'], ['the cookie', 'le biscuit', '🍪'],
      ['the sweets', 'les bonbons', '🍬'], ['the tinsel', 'la guirlande', ''], ['hot chocolate', 'le chocolat chaud', '☕'], ['the North Pole', 'le pôle Nord', '🧭'],
      ['the workshop', 'l\'atelier', ''], ['the winter', 'l\'hiver', '🌨️'], ['the ice', 'la glace', '🧊'], ['cold', 'froid', ''], ['the home', 'la maison, le chez-soi', '🏠'],
      ['Merry Christmas', 'joyeux Noël', ''], ['Happy New Year', 'bonne année', ''], ['Xmas', 'Noël (en abrégé)', ''],
    ] },
    { thema: 'Animals and food', woorden: [
      ['the cat', 'le chat', '🐱'], ['the dog', 'le chien', '🐶'], ['the horse', 'le cheval', '🐴'], ['the cow', 'la vache', '🐮'],
      ['the pig', 'le cochon', '🐷'], ['the sheep', 'le mouton', '🐑'], ['the rabbit', 'le lapin', '🐰'], ['the mouse', 'la souris', '🐭'],
      ['the fish', 'le poisson', '🐟'], ['the bird', 'l\'oiseau', '🐦'], ['the owl', 'le hibou', '🦉'], ['the wolf', 'le loup', '🐺'],
      ['the lion', 'le lion', '🦁'], ['the elephant', 'l\'éléphant', '🐘'],
      ['the apple', 'la pomme', '🍎'], ['the banana', 'la banane', '🍌'], ['the carrot', 'la carotte', '🥕'], ['the bread', 'le pain', '🍞'],
      ['the cheese', 'le fromage', '🧀'], ['the cake', 'le gâteau', '🎂'], ['the egg', 'l\'œuf', '🥚'], ['the milk', 'le lait', '🥛'],
    ] },
    { thema: 'Numbers and colours', woorden: [
      ['one, two, three', '1, 2, 3', ''], ['four, five, six', '4, 5, 6', ''], ['seven, eight, nine', '7, 8, 9', ''], ['ten', '10', ''],
      ['eleven', '11', ''], ['twelve', '12', ''], ['thirteen', '13', ''], ['fourteen', '14', ''], ['fifteen', '15', ''], ['sixteen', '16', ''],
      ['seventeen', '17', ''], ['eighteen', '18', ''], ['nineteen', '19', ''], ['twenty', '20', ''], ['the number', 'le nombre, le chiffre', ''],
      ['red', 'rouge', ''], ['blue', 'bleu', ''], ['green', 'vert', ''], ['yellow', 'jaune', ''], ['orange', 'orange', ''], ['purple', 'violet', ''],
      ['pink', 'rose', ''], ['black', 'noir', ''], ['white', 'blanc', ''], ['brown', 'brun', ''], ['grey', 'gris', ''], ['the colour', 'la couleur', ''], ['together', 'ensemble', ''],
    ] },
    { thema: 'Things and people', woorden: [
      ['the hat', 'le chapeau', '🎩'], ['the scarf', 'l\'écharpe', '🧣'], ['the coat', 'le manteau', '🧥'], ['the boots', 'les bottes', '👢'], ['the sock', 'la chaussette', '🧦'], ['the suit', 'le costume', ''],
      ['the train', 'le train', '🚂'], ['the ball', 'le ballon', '⚽'], ['the book', 'le livre', '📖'], ['the bike', 'le vélo', '🚲'],
      ['the car', 'la voiture', '🚗'], ['the bus', 'le bus', '🚌'], ['the plane', 'l\'avion', '✈️'], ['the boat', 'le bateau', '⛵'],
      ['the pen', 'le bic', '🖊️'], ['the ruler', 'la latte', '📏'], ['the wheel', 'la roue', ''], ['the dice', 'le dé', '🎲'], ['the face', 'la face', ''],
      ['the head', 'la tête', ''], ['the nose', 'le nez', '👃'], ['the ear', 'l\'oreille', '👂'], ['the eye', 'l\'œil', '👁️'], ['the mouth', 'la bouche', '👄'],
      ['the hand', 'la main', '✋'], ['the finger', 'le doigt', ''], ['the leg', 'la jambe, la patte', ''],
      ['mum', 'maman', ''], ['dad', 'papa', ''], ['the sister', 'la sœur', ''], ['the children', 'les enfants', ''], ['the friend', 'l\'ami', ''],
      ['the sky', 'le ciel', ''], ['the sun', 'le soleil', '☀️'], ['the flag', 'le drapeau', ''],
    ] },
    { thema: 'The map', woorden: [
      ['the country', 'le pays', ''], ['the language', 'la langue', ''], ['north', 'le nord', '⬆️'], ['south', 'le sud', '⬇️'],
      ['east', 'l\'est', '➡️'], ['west', 'l\'ouest', '⬅️'], ['the square', 'la case', ''], ['the journey', 'le voyage', ''], ['to fly', 'voler', ''], ['to land', 'atterrir', ''],
      ['the United Kingdom (UK)', 'le Royaume-Uni', ''], ['Germany', 'l\'Allemagne', ''], ['France', 'la France', ''], ['Spain', 'l\'Espagne', ''],
      ['Belgium', 'la Belgique', ''], ['the Netherlands', 'les Pays-Bas', ''], ['China', 'la Chine', ''],
      ['English', 'l\'anglais', ''], ['German', 'l\'allemand', ''], ['French', 'le français', ''], ['Spanish', 'l\'espagnol', ''], ['Dutch', 'le néerlandais', ''], ['Chinese', 'le chinois', ''],
    ] },
    { thema: 'Other words', woorden: [
      ['the riddle', 'l\'énigme', ''], ['the code', 'le code', ''], ['secret', 'secret', ''], ['to hide (hid)', 'cacher (a caché)', ''], ['locked', 'fermé à clé', ''],
      ['the help', 'l\'aide', ''], ['to help', 'aider', ''], ['to need', 'avoir besoin de', ''], ['to find', 'trouver', ''], ['to open', 'ouvrir', ''], ['to bring', 'apporter', ''], ['to go (goes)', 'aller (va)', ''],
      ['to give', 'donner', ''], ['to write', 'écrire', ''], ['to take', 'prendre', ''], ['to touch', 'toucher', ''], ['to speak', 'parler', ''], ['to move', 'bouger, se déplacer', ''], ['to mix up (mixed up)', 'mélanger (mélangé)', ''],
      ['to sleep (sleeping)', 'dormir (en train de dormir)', ''], ['to laugh (laughing)', 'rire (en train de rire)', ''], ['the problem', 'le problème', ''], ['the danger', 'le danger', ''], ['the news', 'les nouvelles', ''],
      ['the word', 'le mot', ''], ['the line', 'la ligne', ''], ['the place', 'la place', ''], ['the answer', 'la réponse', ''], ['the odd one out', 'l\'intrus', ''], ['the first letter', 'la première lettre', ''],
      ['how many', 'combien', ''], ['what', 'quoi, quel', ''], ['where', 'où', ''], ['who', 'qui', ''], ['every', 'chaque', ''], ['only', 'seulement', ''], ['first', 'd\'abord', ''], ['then', 'puis', ''], ['after', 'après', ''], ['back', 'en arrière, de retour', ''], ['a few', 'quelques', ''],
      ['good', 'bon, sage', ''], ['bad', 'mauvais', ''], ['big', 'grand', ''], ['funny', 'drôle', ''], ['naughty', 'coquin', ''], ['happy', 'heureux', ''], ['hot', 'chaud', ''], ['today', 'aujourd\'hui', ''], ['the day (days)', 'le jour (les jours)', ''], ['the week', 'la semaine', ''], ['very', 'très', ''], ['with', 'avec', ''], ['this year', 'cette année', ''],
      ['no', 'pas de, non', ''], ['not (does not, can\'t)', 'ne… pas (ne… pas, ne peut pas)', ''], ['please', 's\'il te plaît', ''], ['thank you', 'merci', ''], ['in', 'dans', ''], ['under', 'sous', ''], ['on', 'sur', ''], ['people', 'les gens', ''],
    ] },
  ],
};
