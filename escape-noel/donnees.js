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
  // La variante (A à F) change le code final : une variante par groupe, donc 6 codes différents.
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
    // Jamais de kerstsok ici !
    objets: [
      { id: 'kerstman', x: 13, y: 22 }, { id: 'ster', x: 38, y: 16 }, { id: 'kerstbal', x: 63, y: 24 }, { id: 'kerstboom', x: 87, y: 20 },
      { id: 'elf', x: 20, y: 52 }, { id: 'kaars', x: 45, y: 48 }, { id: 'bel', x: 68, y: 55 }, { id: 'sjaal', x: 89, y: 50 },
      { id: 'rendier', x: 13, y: 82 }, { id: 'cadeau', x: 38, y: 84 }, { id: 'slee', x: 63, y: 80 }, { id: 'sneeuwman', x: 87, y: 83 },
    ],
    ontbreekt: { nl: 'Oh nee! Er ontbreekt iets in mijn werkplaats! Welk voorwerp ontbreekt? Kijk in jullie woordenboek.' },
    antwoord: 'KERSTSOK',
    indices: ['Comparez l\'écran et le woordenboek, objet par objet.', 'Cochez sur le papier chaque objet que vous voyez à l\'écran.'],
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
  },

  enigme5: {
    titel: 'De woordzoeker',
    secours: '5555',
    ster: 'oranje',
    dossier: 5,
    zoek: { nl: 'Zoek alle woorden. Daarna vinden jullie een getal.' },
    fr: 'Trouvez tous les mots, puis un nombre.',
    // Une grille 12 × 12 par variante (donc par groupe), mots en →, ↓ et ↘, lettres au hasard ailleurs (2026-12-13).
    // Fabriquées et vérifiées par tests/woordzoeker-noel.js (chaque mot une seule fois). Sous chaque grille : où sont les mots (ligne, colonne).
    grilles: {
      A: [
        'KCADEAULSRTC',
        'EEKIRENDIERE',
        'NERATNLNOOTA',
        'SNSSACAWANZO',
        'BTLKTRPERCSS',
        'AMEESMSGANSA',
        'ZIERENAFPSET',
        'HEESNEBNAVEE',
        'TLMTBUEVEGAL',
        'DFEBRSLENGEL',
        'SJRAMEVZOVWE',
        'KTNLRALSJAAL',
      ],
      // KERSTMAN ↘ 1,1 · SLEE ↓ 4,3 · STER ↘ 4,1 · RENDIER → 2,5 · CADEAU → 1,2 · KERSTBAL ↓ 5,4 · KAARS ↘ 2,3 · BEL ↓ 8,7 · ELF ↓ 8,2 · SJAAL → 12,8 · NEUS ↓ 7,6 · GANS → 6,8 · ENGEL → 10,8 · NOOT → 3,8
      B: [
        'SKERSTBALSKN',
        'NTEMCADEAUUI',
        'RHEEKAARSBSE',
        'WNEREEEZNENN',
        'BNCTEANKNLNE',
        'POLRAASGERBU',
        'EOSJAALRELAS',
        'LTZOENNISLFA',
        'GKERSTMANLON',
        'ARENDIEROLEV',
        'NSWSWEDEHERE',
        'SSTOSJOENRHS',
      ],
      // KERSTMAN → 9,2 · SLEE ↘ 8,9 · STER ↘ 1,1 · RENDIER → 10,2 · CADEAU → 2,5 · KERSTBAL → 1,2 · KAARS → 3,5 · BEL ↓ 3,10 · ELF ↘ 6,9 · SJAAL → 7,3 · NEUS ↓ 4,12 · GANS ↓ 9,1 · ENGEL ↘ 4,6 · NOOT ↓ 5,2
      C: [
        'KSEALLWDCGRR',
        'AGRENDIERACT',
        'ALEKPZRKENSE',
        'RWMEEBELISLL',
        'SRBKMRENCIEF',
        'FBOKEWSNEEEF',
        'VNNSNEETGUOA',
        'KERSTMANBESA',
        'ZNOOTEULAALR',
        'VEJMUNRSELLO',
        'UDNCADEAUETB',
        'TSJAALAFNNGD',
      ],
      // KERSTMAN → 8,1 · SLEE ↓ 3,11 · STER ↘ 7,4 · RENDIER → 2,3 · CADEAU → 11,4 · KERSTBAL ↘ 3,4 · KAARS ↓ 1,1 · BEL → 4,6 · ELF ↓ 3,12 · SJAAL → 12,2 · NEUS ↘ 5,8 · GANS ↓ 1,10 · ENGEL ↘ 5,7 · NOOT → 9,2
      D: [
        'NENVUECJGRIK',
        'LLEALUAEAESE',
        'KFIMONDKNNER',
        'EEOBEHENSDKS',
        'NVRPEHAAHIAT',
        'GTTSCNUEDEAM',
        'ESSRTBTSLRRA',
        'LZLWNBABJOSN',
        'RLFECAABEAWE',
        'NOOTETELRLAT',
        'ZPNEUSSTERHL',
        'MVGJFRWUEAEU',
      ],
      // KERSTMAN ↓ 1,12 · SLEE ↘ 7,2 · STER → 11,7 · RENDIER ↓ 1,10 · CADEAU ↓ 1,7 · KERSTBAL ↘ 3,1 · KAARS ↓ 4,11 · BEL ↘ 8,8 · ELF ↓ 1,2 · SJAAL ↘ 7,8 · NEUS → 11,3 · GANS ↓ 1,9 · ENGEL ↓ 4,1 · NOOT → 10,1
      E: [
        'IVNVBSENROOR',
        'RORKVELKWEEE',
        'UAACWRFFZERN',
        'JAKKERSTBALD',
        'ECESKELNSHRI',
        'JGRTAJEIEILE',
        'TASEATEENUSR',
        'ANTRRZWSZOSE',
        'LSMVSAKTJFOE',
        'KMAENGELWABT',
        'ELNCADEAUOAV',
        'ZMNWEAFBELTL',
      ],
      // KERSTMAN ↓ 4,3 · SLEE ↓ 4,7 · STER ↓ 5,4 · RENDIER ↓ 1,12 · CADEAU → 11,4 · KERSTBAL → 4,4 · KAARS ↓ 5,5 · BEL → 12,8 · ELF ↓ 1,7 · SJAAL ↘ 8,8 · NEUS ↘ 5,8 · GANS ↓ 6,2 · ENGEL → 10,4 · NOOT ↘ 7,9
      F: [
        'NKERSTMANEEN',
        'STNLRENDIERA',
        'JRLCADEAUBTC',
        'AZNOOFWREUOG',
        'ASLEEROOVLNN',
        'LVAWRRJSGJFB',
        'KERSTBALTBPO',
        'AADKGTSENGEL',
        'KASLABAOREJL',
        'AZTENALNEUSS',
        'HLEMSPRNTUZD',
        'BTRNOOTSSNZL',
      ],
      // KERSTMAN → 1,2 · SLEE → 5,2 · STER ↓ 9,3 · RENDIER → 2,5 · CADEAU → 3,4 · KERSTBAL → 7,1 · KAARS ↘ 8,4 · BEL ↘ 7,10 · ELF ↘ 4,9 · SJAAL ↓ 2,1 · NEUS → 10,8 · GANS ↓ 8,5 · ENGEL → 8,8 · NOOT → 12,4
    },
    // Les 14 mots, dans l'ordre des images de la feuille. Les mots à étoile (★1 à ★5) : leurs premières lettres donnent la réponse.
    mots: ['KERSTMAN', 'NEUS', 'SLEE', 'STER', 'ELF', 'RENDIER', 'CADEAU', 'GANS', 'KERSTBAL', 'KAARS', 'ENGEL', 'BEL', 'NOOT', 'SJAAL'],
    etoiles: ['NEUS', 'ELF', 'GANS', 'ENGEL', 'NOOT'],
    antwoord: 'NEGEN',
    bravo: 'NEGEN = 9!',
    indices: ['Regardez bien les mots avec une étoile ★.', 'Prenez la première lettre des mots ★1 à ★5.'],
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
    victoire: { nl: 'Jullie hebben mijn uitdaging aangekund! Zalig kerstfeest!' },
    diplome: 'Montrez cet écran à Meester Noé.',
    indices: ['Regardez votre sterrenkaart : chaque étoile a un chiffre.', 'N\'utilisez que les étoiles citées, dans l\'ordre.'],
  },
};
