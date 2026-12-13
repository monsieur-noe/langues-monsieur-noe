// =====================================================================
// ESCAPE GAME DE NOËL, VERSION P5-P6 « Het grote raadsel van de Kerstman » : LE FICHIER DE DONNÉES
// =====================================================================
// Version tout papier (demandée le 2026-12-13) : Meester Noé vérifie chaque réponse à son bureau,
// dit le chiffre de l'étoile et donne la feuille suivante. Mêmes règles que donnees.js :
//  - Changez seulement le texte ENTRE les guillemets '…' ; une apostrophe s'écrit \'.
//  - Gardez les virgules en fin de ligne. Les lignes qui commencent par // sont des explications.
// Chaque groupe (A à F) a ses propres réponses. Après une modification :
//   tests/resoudre-p56-noel.py résout chaque feuille imprimée et vérifie qu'il n'y a qu'une solution.
// =====================================================================

export const P56 = {

  // Les groupes : mêmes noms et mêmes images qu'en P3-P4 (images de donnees.js).
  groupes: [
    { naam: 'Groep Ster', beeld: 'ster', variante: 'A' },
    { naam: 'Groep Bel', beeld: 'bel', variante: 'B' },
    { naam: 'Groep Slee', beeld: 'slee', variante: 'C' },
    { naam: 'Groep Kaars', beeld: 'kaars', variante: 'D' },
    { naam: 'Groep Elf', beeld: 'elf', variante: 'E' },
    { naam: 'Groep Sneeuwman', beeld: 'sneeuwman', variante: 'F' },
  ],

  // Le chiffre de chaque étoile, pour chaque groupe (Meester Noé le dit quand l'énigme est réussie).
  // groen = raadsel 1, geel = 2, rood = 3, blauw = 4, oranje = 5, paars = 6.
  sterren: {
    A: { groen: 3, geel: 7, rood: 1, blauw: 5, oranje: 2, paars: 6 },
    B: { groen: 6, geel: 2, rood: 8, blauw: 4, oranje: 9, paars: 1 },
    C: { groen: 5, geel: 9, rood: 3, blauw: 7, oranje: 1, paars: 4 },
    D: { groen: 1, geel: 4, rood: 6, blauw: 2, oranje: 8, paars: 7 },
    E: { groen: 7, geel: 3, rood: 2, blauw: 9, oranje: 5, paars: 8 },
    F: { groen: 2, geel: 8, rood: 5, blauw: 6, oranje: 4, paars: 3 },
  },

  // ---------- De brief : la première lettre de chaque phrase donne un nombre (acrostiche) ----------
  brief: {
    vraag: 'In mijn brief zit een geheim getal. Welk getal?',
    varianten: {
      A: { getal: 8, zinnen: ['Allemaal hallo, lieve kinderen!', 'Cadeaus maken is mijn werk, maar nu heb ik een groot probleem.', 'Hier op de Noordpool staat mijn kist met alle cadeaus, en de kist is op slot.', 'Tien elfen hebben de code verstopt in zes raadsels.'] },
      B: { getal: 4, zinnen: ['Vandaag heb ik een groot probleem, lieve kinderen.', 'Ik ben de code van mijn kist met cadeaus kwijt.', 'Een elf heeft de code verstopt in zes raadsels.', 'Rendieren kunnen niet lezen, maar jullie wel!'] },
      C: { getal: 6, zinnen: ['Zonder jullie hulp zijn er geen cadeaus dit jaar!', 'Een elf heeft de code van mijn kist met cadeaus verstopt.', 'Samen kunnen jullie zijn zes raadsels oplossen.'] },
      D: { getal: 2, zinnen: ['Tot vandaag was alles goed op de Noordpool.', 'Wat een probleem: mijn kist met cadeaus is op slot!', 'Een elf heeft de code verstopt in zes raadsels.', 'En alleen slimme kinderen kunnen ze oplossen.'] },
      E: { getal: 9, zinnen: ['Nu heb ik een groot probleem, lieve kinderen.', 'Een elf heeft de code van mijn kist met cadeaus verstopt.', 'Geen code, geen cadeaus!', 'Elke code zit in een raadsel: er zijn er zes.', 'Niemand op de Noordpool kan ze oplossen... jullie wel?'] },
      F: { getal: 3, zinnen: ['De kist met alle cadeaus is op slot.', 'Raadsels: dat is de enige weg naar de code.', 'Ik ben de code kwijt, want een elf heeft hem verstopt in zes raadsels.', 'Een beetje hulp van jullie is welkom!'] },
    },
    indices: ['La lettre cache un nombre en néerlandais.', 'Lisez seulement la première lettre de chaque phrase.'],
  },

  // ---------- Raadsel 1 : le code secret (chaque lettre est décalée dans l'alphabet) ----------
  // « sleutel » = le décalage, trouvé grâce à la question ; « bericht » = le message en clair (la feuille l'imprime codé).
  raadsel1: {
    titel: 'Het geheimschrift van de elf',
    uitleg: 'Elke letter is een paar plaatsen verder geschoven in het alfabet. Na Z komt weer A.',
    voorbeeld: { sleutel: 1, bericht: 'HALLO' }, // imprimé : IBMMP → HALLO
    varianten: {
      A: { vraag: 'Hoeveel poten heeft een rendier?', sleutel: 4, bericht: 'ZALIG KERSTFEEST' },
      B: { vraag: 'Hoeveel dagen heeft een week?', sleutel: 7, bericht: 'GELUKKIG NIEUWJAAR' },
      C: { vraag: 'Hoeveel vingers heb je aan een hand?', sleutel: 5, bericht: 'WARME CHOCOLADE' },
      D: { vraag: 'Hoeveel wielen heeft een fiets?', sleutel: 2, bericht: 'SNEEUW EN IJS' },
      E: { vraag: 'Hoeveel kleuren heeft de vlag van België?', sleutel: 3, bericht: 'DE RENDIEREN SLAPEN' },
      F: { vraag: 'Hoeveel kanten heeft een dobbelsteen?', sleutel: 6, bericht: 'HET ELFJE LACHT' },
    },
    indices: ['Trouvez d\'abord la clé : la réponse à la question est un nombre.', 'Reculez chaque lettre de ce nombre de places dans l\'alphabet (après A, on revient à Z).'],
  },

  // ---------- Raadsel 2 : 4 lutins, 4 pays, 4 cadeaux (grille de logique) ----------
  // Indices fabriqués et vérifiés : une seule solution pour chaque groupe (oplossing : lutin → [pays, cadeau]).
  raadsel2: {
    titel: 'Wie gaat waarheen?',
    elfen: ['Pip', 'Lot', 'Bram', 'Fien'],
    landen: ['België', 'Frankrijk', 'Spanje', 'Duitsland'],
    cadeaus: ['trein', 'bal', 'boek', 'fiets'],
    vraag: 'Welke elf gaat naar Spanje? Welk cadeau brengt die elf mee?',
    varianten: {
      A: { aanwijzingen: ['De fiets gaat niet naar Spanje.', 'Lot brengt de fiets.', 'Bram gaat niet naar Spanje.', 'De elf die naar Duitsland gaat, brengt de bal.', 'Fien brengt de trein niet.', 'Lot gaat niet naar Frankrijk.', 'Pip brengt de trein niet.', 'Fien gaat niet naar Spanje.'],
        oplossing: { Pip: ['Spanje', 'boek'], Lot: ['België', 'fiets'], Bram: ['Frankrijk', 'trein'], Fien: ['Duitsland', 'bal'] } },
      B: { aanwijzingen: ['Bram gaat niet naar Frankrijk.', 'Bram gaat niet naar Spanje.', 'De trein gaat niet naar Duitsland.', 'De elf die naar Frankrijk gaat, brengt de fiets.', 'De trein gaat niet naar Spanje.', 'Het boek gaat niet naar Spanje.', 'Pip brengt het boek.', 'Fien brengt de fiets niet.'],
        oplossing: { Pip: ['Duitsland', 'boek'], Lot: ['Frankrijk', 'fiets'], Bram: ['België', 'trein'], Fien: ['Spanje', 'bal'] } },
      C: { aanwijzingen: ['Pip gaat naar België.', 'Bram brengt de trein niet.', 'Het boek gaat niet naar Frankrijk.', 'Pip brengt de bal.', 'Lot brengt het boek.', 'Het boek gaat niet naar Spanje.', 'De fiets gaat niet naar Spanje.'],
        oplossing: { Pip: ['België', 'bal'], Lot: ['Duitsland', 'boek'], Bram: ['Frankrijk', 'fiets'], Fien: ['Spanje', 'trein'] } },
      D: { aanwijzingen: ['Bram brengt het boek niet.', 'Pip brengt het boek niet.', 'Lot brengt de bal.', 'De trein gaat niet naar Frankrijk.', 'Pip brengt de trein niet.', 'Bram gaat niet naar België.', 'De elf die naar Duitsland gaat, brengt het boek.', 'De bal gaat niet naar België.'],
        oplossing: { Pip: ['België', 'fiets'], Lot: ['Frankrijk', 'bal'], Bram: ['Spanje', 'trein'], Fien: ['Duitsland', 'boek'] } },
      E: { aanwijzingen: ['Lot gaat naar Frankrijk.', 'De elf die naar Frankrijk gaat, brengt de bal.', 'De fiets gaat niet naar Spanje.', 'Fien brengt het boek niet.', 'De elf die naar Duitsland gaat, brengt het boek.', 'Pip brengt de trein.'],
        oplossing: { Pip: ['Spanje', 'trein'], Lot: ['Frankrijk', 'bal'], Bram: ['Duitsland', 'boek'], Fien: ['België', 'fiets'] } },
      F: { aanwijzingen: ['De elf die naar Frankrijk gaat, brengt de bal.', 'Fien gaat naar Duitsland.', 'Bram gaat naar Frankrijk.', 'De elf die naar Duitsland gaat, brengt de fiets.', 'Lot brengt de trein.', 'Pip gaat niet naar België.'],
        oplossing: { Pip: ['Spanje', 'boek'], Lot: ['België', 'trein'], Bram: ['Frankrijk', 'bal'], Fien: ['Duitsland', 'fiets'] } },
    },
    indices: ['Une coche (✓) dans une case = des croix (✗) dans toute la ligne et la colonne.', 'Utilisez les deux grilles ensemble : ce que vous savez du pays vous aide pour le cadeau.'],
  },

  // ---------- Raadsel 3 : « Wie ben ik? » (remplace les horloges : matière pas encore vue) ----------
  // 8 dessins avec une lettre ; 4 devinettes. Les 4 bonnes lettres, dans l'ordre des devinettes, donnent un mot.
  // Les 4 autres dessins sont des pièges qui ressemblent (kaars / lamp, rendier / hert…). dingen = [lettre, mot du woordenboek].
  raadsel3: {
    titel: 'Wie ben ik?',
    uitleg: 'Lees elk raadsel. Welk ding is het? Schrijf de letter van dat ding.',
    varianten: {
      A: { woord: 'STER', raadsels: ['Ik geef licht en ik heb een vlam.', 'Ik heb vier poten. Ik trek de slee van de Kerstman.', 'Je draagt mij op je hoofd als het koud is.', 'Ik ben in de lucht. Ik ben geel en warm.'],
        dingen: [['L', 'de wolk'], ['T', 'het rendier'], ['O', 'de lamp'], ['E', 'de muts'], ['A', 'het hert'], ['R', 'de zon'], ['N', 'de sjaal'], ['S', 'de kaars']] },
      B: { woord: 'MUTS', raadsels: ['Je draagt mij op je hoofd als het koud is.', 'Ik ben wit en koud. Mijn neus is een wortel.', 'Ik ben rond en ik hang in de kerstboom.', 'Ik ben een vogel. Ik heb twee poten en ik zwem graag.'],
        dingen: [['O', 'de appel'], ['S', 'de gans'], ['E', 'de engel'], ['M', 'de muts'], ['R', 'de wolf'], ['T', 'de kerstbal'], ['K', 'de sjaal'], ['U', 'de sneeuwman']] },
      C: { woord: 'WOLK', raadsels: ['Ik ben in de lucht. Uit mij valt sneeuw.', 'Ik geef licht, maar ik heb geen vlam.', 'Je draagt mij aan je voet.', 'Met mij open je de kist.'],
        dingen: [['E', 'de kaars'], ['K', 'de sleutel'], ['A', 'de vogel'], ['L', 'de laars'], ['T', 'de deur'], ['W', 'de wolk'], ['I', 'de muts'], ['O', 'de lamp']] },
      D: { woord: 'LAMP', raadsels: ['Ik ben oranje. De sneeuwman heeft mij als neus.', 'De rendieren trekken mij over de sneeuw.', 'Ik ben klein en ik help de Kerstman.', 'Je kan mij lezen.'],
        dingen: [['M', 'de elf'], ['O', 'de banaan'], ['S', 'de trein'], ['A', 'de slee'], ['R', 'de kerstman'], ['P', 'het boek'], ['E', 'de fiets'], ['L', 'de wortel']] },
      E: { woord: 'HERT', raadsels: ['Ik ben geel en je kan mij eten.', 'Ik ben een dier met vier poten. Ik lijk op een hond.', 'Ding dong! Ik maak muziek.', 'Ik heb twee wielen.'],
        dingen: [['N', 'de trein'], ['R', 'de bel'], ['A', 'de zon'], ['T', 'de fiets'], ['O', 'de gans'], ['H', 'de banaan'], ['S', 'de kaars'], ['E', 'de wolf']] },
      F: { woord: 'GANS', raadsels: ['Je kan mij eten. Ik ben bruin en zoet.', 'Ik ben geel en ik heb vijf punten.', 'Je draagt mij om je nek als het koud is.', 'Ik heb vleugels, maar ik ben geen vogel.'],
        dingen: [['T', 'de gans'], ['A', 'de ster'], ['E', 'de muts'], ['G', 'de chocolade'], ['O', 'de kerstbal'], ['S', 'de engel'], ['R', 'de appel'], ['N', 'de sjaal']] },
    },
    indices: ['Cherchez dans le woordenboek les mots que vous ne connaissez pas (vlam, hoofd, voet…).', 'Attention aux pièges : deux dessins se ressemblent parfois. Relisez tout le raadsel.'],
  },

  // ---------- Raadsel 4 : le voyage du traîneau sur la carte (noorden, zuiden, oosten, westen) ----------
  // Plan de 6 rangées × 7 colonnes ; départ au pôle Nord. pays : [rangée, colonne]. On ne compte pas la case de départ.
  raadsel4: {
    titel: 'De reis van de slee',
    start: [1, 4],
    landen: { 'het Verenigd Koninkrijk': [2, 2], Nederland: [3, 4], België: [4, 4], Duitsland: [4, 5], Frankrijk: [5, 3], Spanje: [6, 2], China: [3, 7] },
    talen: { 'het Verenigd Koninkrijk': 'Engels', Nederland: 'Nederlands', Duitsland: 'Duits', Frankrijk: 'Frans', Spanje: 'Spaans', China: 'Chinees' },
    vraag: 'In welk land landt de slee? Welke taal spreken ze daar?',
    // etappes : [richting, aantal vakjes en lettres]
    varianten: {
      A: { land: 'Nederland', etappes: [['westen', 'drie'], ['zuiden', 'drie'], ['noorden', 'een'], ['oosten', 'drie']] },
      B: { land: 'Frankrijk', etappes: [['westen', 'twee'], ['zuiden', 'drie'], ['oosten', 'een'], ['zuiden', 'een']] },
      C: { land: 'Spanje', etappes: [['westen', 'een'], ['zuiden', 'twee'], ['westen', 'een'], ['zuiden', 'drie']] },
      D: { land: 'Duitsland', etappes: [['oosten', 'twee'], ['zuiden', 'vier'], ['westen', 'een'], ['noorden', 'een']] },
      E: { land: 'het Verenigd Koninkrijk', etappes: [['oosten', 'twee'], ['zuiden', 'vier'], ['westen', 'vier'], ['noorden', 'drie']] },
      F: { land: 'China', etappes: [['oosten', 'twee'], ['zuiden', 'drie'], ['noorden', 'een'], ['oosten', 'een']] },
    },
    indices: ['Regardez la rose des vents : noorden = en haut, zuiden = en bas, oosten = à droite, westen = à gauche.', 'Ne comptez pas la case où le traîneau se trouve. Marquez chaque arrêt au crayon.'],
  },

  // ---------- Raadsel 5 : les mots mélangés ; les lettres des cases numérotées donnent un mot ----------
  // woord = le mot à retrouver (dans le woordenboek) ; door = les lettres mélangées ; plek = la case numérotée (1 = 1re lettre).
  raadsel5: {
    titel: 'De letters van de elf',
    uitleg: 'De elf heeft de letters door elkaar gegooid. Zoek de woorden in jullie woordenboek.',
    varianten: {
      A: { antwoord: 'WINTER', woorden: [{ woord: 'sneeuw', door: 'SUEEWN', plek: 6 }, { woord: 'kist', door: 'SIKT', plek: 2 }, { woord: 'hand', door: 'HNDA', plek: 3 }, { woord: 'fiets', door: 'ISETF', plek: 4 }, { woord: 'sleutel', door: 'EEUTLLS', plek: 3 }, { woord: 'wortel', door: 'ORLTWE', plek: 3 }] },
      B: { antwoord: 'CADEAU', woorden: [{ woord: 'cadeau', door: 'CUDAAE', plek: 1 }, { woord: 'lamp', door: 'ALPM', plek: 2 }, { woord: 'rendier', door: 'DRIENRE', plek: 4 }, { woord: 'boek', door: 'KEBO', plek: 3 }, { woord: 'hand', door: 'HDAN', plek: 2 }, { woord: 'sneeuw', door: 'EUENWS', plek: 5 }] },
      C: { antwoord: 'SNEEUW', woorden: [{ woord: 'kerstbal', door: 'ELKSRTAB', plek: 4 }, { woord: 'gans', door: 'AGSN', plek: 3 }, { woord: 'ster', door: 'STRE', plek: 3 }, { woord: 'koekje', door: 'EKEJOK', plek: 3 }, { woord: 'neus', door: 'SEUN', plek: 3 }, { woord: 'wolf', door: 'LOFW', plek: 1 }] },
      D: { antwoord: 'PAKJES', woorden: [{ woord: 'appel', door: 'PPLEA', plek: 2 }, { woord: 'laars', door: 'AALRS', plek: 2 }, { woord: 'kist', door: 'TISK', plek: 1 }, { woord: 'sjaal', door: 'JSAAL', plek: 2 }, { woord: 'kerstbal', door: 'KBSLTRAE', plek: 2 }, { woord: 'sneeuw', door: 'ESNWUE', plek: 1 }] },
      E: { antwoord: 'KOEKJE', woorden: [{ woord: 'boek', door: 'OBKE', plek: 4 }, { woord: 'koekje', door: 'KOEJEK', plek: 2 }, { woord: 'ster', door: 'RSTE', plek: 3 }, { woord: 'kist', door: 'TSIK', plek: 1 }, { woord: 'pakje', door: 'EPKAJ', plek: 4 }, { woord: 'wortel', door: 'LTOEWR', plek: 5 }] },
      F: { antwoord: 'MANTEL', woorden: [{ woord: 'muts', door: 'STUM', plek: 1 }, { woord: 'lamp', door: 'APML', plek: 2 }, { woord: 'engel', door: 'NEGLE', plek: 2 }, { woord: 'ster', door: 'RTES', plek: 2 }, { woord: 'deur', door: 'UERD', plek: 2 }, { woord: 'laars', door: 'RALSA', plek: 1 }] },
    },
    indices: ['Chaque mot mélangé est un mot du woordenboek qui a exactement ces lettres.', 'Recopiez la lettre de la case numérotée de chaque mot, dans l\'ordre 1, 2, 3…'],
  },

  // ---------- Raadsel 6 : les calculs en images ; la réponse s'écrit en néerlandais ----------
  // waarden = cadeau, bel, ster ; la feuille calcule les sommes. Question : cadeau + bel + ster + ster.
  raadsel6: {
    titel: 'De rekensom van de Kerstman',
    vraag: 'Schrijf het antwoord in het Nederlands.',
    varianten: {
      A: { cadeau: 4, bel: 3, ster: 6, antwoord: 'NEGENTIEN' },
      B: { cadeau: 5, bel: 2, ster: 4, antwoord: 'VIJFTIEN' },
      C: { cadeau: 3, bel: 5, ster: 4, antwoord: 'ZESTIEN' },
      D: { cadeau: 6, bel: 1, ster: 5, antwoord: 'ZEVENTIEN' },
      E: { cadeau: 2, bel: 4, ster: 3, antwoord: 'TWAALF' },
      F: { cadeau: 3, bel: 2, ster: 4, antwoord: 'DERTIEN' },
    },
    indices: ['Commencez par la première ligne : trois cadeaux identiques.', 'Remplacez ensuite ce que vous connaissez dans la ligne suivante.'],
  },

  // ---------- De kist : le message du téléphone décrit les étoiles par leur couleur ----------
  // Le code = le nombre de la lettre, puis les chiffres des 3 étoiles décrites, dans l'ordre.
  kist: {
    titel: 'De kist',
    varianten: {
      A: { sterren: ['blauw', 'groen', 'rood'], bericht: 'Ho ho ho! Mijn code heeft vier cijfers. Eerst het getal van mijn brief. Dan de ster met de kleur van de lucht. Dan de ster met de kleur van geel en blauw samen. En dan de ster met de kleur van de neus van mijn rendier Rudolf.' },
      B: { sterren: ['oranje', 'paars', 'geel'], bericht: 'Ho ho ho! Mijn code heeft vier cijfers. Eerst het getal van mijn brief. Dan de ster met de kleur van een wortel. Dan de ster met de kleur van rood en blauw samen. En dan de ster met de kleur van de zon.' },
      C: { sterren: ['rood', 'oranje', 'groen'], bericht: 'Ho ho ho! Mijn code heeft vier cijfers. Eerst het getal van mijn brief. Dan de ster met de kleur van mijn pak. Dan de ster met de kleur van rood en geel samen. En dan de ster met de kleur van een kerstboom.' },
      D: { sterren: ['paars', 'blauw', 'geel'], bericht: 'Ho ho ho! Mijn code heeft vier cijfers. Eerst het getal van mijn brief. Dan de ster met de kleur van rood en blauw samen. Dan de ster met de kleur van de lucht. En dan de ster met de kleur van een banaan.' },
      E: { sterren: ['groen', 'rood', 'oranje'], bericht: 'Ho ho ho! Mijn code heeft vier cijfers. Eerst het getal van mijn brief. Dan de ster met de kleur van geel en blauw samen. Dan de ster met de kleur van de neus van mijn rendier Rudolf. En dan de ster met de kleur van een wortel.' },
      F: { sterren: ['geel', 'paars', 'blauw'], bericht: 'Ho ho ho! Mijn code heeft vier cijfers. Eerst het getal van mijn brief. Dan de ster met de kleur van de zon. Dan de ster met de kleur van rood en blauw samen. En dan de ster met de kleur van de lucht.' },
    },
    indices: ['Chaque phrase décrit une couleur : cherchez les mots dans le woordenboek.', 'Le code : le nombre de la lettre, puis les chiffres des étoiles, dans l\'ordre du message.'],
  },

  // ---------- Het woordenboek (glossaire néerlandais → français), par thème ----------
  // [mot néerlandais, traduction, dessin provisoire (facultatif)]
  woordenboek: [
    { thema: 'Kerstmis', woorden: [
      ['de kerstman', 'le Père Noël', '🎅'], ['de kerstboom', 'le sapin de Noël', '🎄'], ['de kerstbal', 'la boule de Noël', '🔴'], ['de ster', 'l\'étoile', '⭐'],
      ['de sneeuw', 'la neige', '❄️'], ['de sneeuwman', 'le bonhomme de neige', '⛄'], ['het rendier (de rendieren)', 'le renne (les rennes)', '🦌'], ['het hert', 'le cerf', '🦌'],
      ['de slee', 'le traîneau', '🛷'], ['de elf (de elfen)', 'le lutin (les lutins)', '🧝'], ['het elfje', 'le petit lutin', '🧝'], ['de engel', 'l\'ange', '👼'],
      ['het cadeau', 'le cadeau', '🎁'], ['het pakje (de pakjes)', 'le paquet (les paquets)', '🎁'], ['de kaars', 'la bougie', '🕯️'], ['de bel', 'la cloche', '🔔'],
      ['de kist', 'le coffre', '🧰'], ['de sleutel', 'la clé', '🔑'], ['de brief', 'la lettre', '✉️'], ['het koekje', 'le biscuit', '🍪'],
      ['de chocolade', 'le chocolat', '🍫'], ['de Noordpool', 'le pôle Nord', '🧭'], ['de winter', 'l\'hiver', '🌨️'], ['het ijs', 'la glace', '🧊'],
      ['zalig kerstfeest', 'joyeux Noël', ''], ['gelukkig nieuwjaar', 'bonne année', ''],
    ] },
    { thema: 'Dingen en dieren', woorden: [
      ['de muts', 'le bonnet', '🧢'], ['de sjaal', 'l\'écharpe', '🧣'], ['de mantel', 'le manteau', '🧥'], ['de laars', 'la botte', '👢'],
      ['de trein', 'le train', '🚂'], ['de bal', 'le ballon', '⚽'], ['het boek', 'le livre', '📖'], ['de fiets', 'le vélo', '🚲'],
      ['het wiel', 'la roue', ''], ['de dobbelsteen', 'le dé', '🎲'], ['de kant', 'la face, le côté', ''], ['de lamp', 'la lampe', '💡'], ['de deur', 'la porte', '🚪'],
      ['de wolk', 'le nuage', '☁️'], ['de zon', 'le soleil', '☀️'], ['de lucht', 'le ciel', ''],
      ['de wortel', 'la carotte', '🥕'], ['de appel', 'la pomme', '🍎'], ['de banaan', 'la banane', '🍌'], ['de gans', 'l\'oie', '🪿'], ['de wolf', 'le loup', '🐺'],
      ['de poot (de poten)', 'la patte (les pattes)', ''], ['de neus', 'le nez', '👃'], ['de hand', 'la main', '✋'], ['de vinger', 'le doigt', ''],
      ['het pak', 'le costume', ''], ['de vlag', 'le drapeau', ''],
    ] },
    { thema: 'De tijd', woorden: [
      ['de dag (de dagen)', 'le jour (les jours)', ''], ['de week', 'la semaine', ''], ['het jaar', 'l\'année', ''], ['vandaag', 'aujourd\'hui', ''],
    ] },
    { thema: 'Wie ben ik?', woorden: [
      ['het licht (licht geven)', 'la lumière (éclairer)', ''], ['de vlam', 'la flamme', '🔥'], ['trekken (trek)', 'tirer', ''], ['dragen (draagt)', 'porter', ''],
      ['het hoofd', 'la tête', ''], ['de nek', 'le cou', ''], ['de voet', 'le pied', '🦶'], ['koud', 'froid', ''], ['wit', 'blanc', ''], ['bruin', 'brun', ''],
      ['zoet', 'sucré', ''], ['rond', 'rond', ''], ['hangen (hang)', 'pendre, être accroché', ''], ['de vogel', 'l\'oiseau', '🐦'], ['de vleugel (de vleugels)', 'l\'aile (les ailes)', ''],
      ['zwemmen (zwem)', 'nager', ''], ['graag', 'volontiers, aimer', ''], ['het dier', 'l\'animal', ''], ['de hond', 'le chien', '🐕'], ['lijken op (lijk op)', 'ressembler à', ''],
      ['de punt (de punten)', 'la pointe (les pointes)', ''], ['de muziek', 'la musique', '🎵'], ['vallen (valt)', 'tomber', ''], ['openen (open)', 'ouvrir', ''],
      ['helpen (help)', 'aider', ''], ['geven (geef)', 'donner', ''], ['als', 'quand', ''], ['mij', 'moi, me', ''], ['het ding', 'la chose', ''], ['klein', 'petit', ''], ['uit', 'hors de', ''],
    ] },
    { thema: 'De kaart', woorden: [
      ['het land', 'le pays', ''], ['de taal', 'la langue', ''], ['het noorden', 'le nord', '⬆️'], ['het zuiden', 'le sud', '⬇️'],
      ['het oosten', 'l\'est', '➡️'], ['het westen', 'l\'ouest', '⬅️'], ['het vakje', 'la case', ''], ['vliegen', 'voler', ''], ['landen', 'atterrir', ''],
      ['het Verenigd Koninkrijk', 'le Royaume-Uni', ''], ['Duitsland', 'l\'Allemagne', ''], ['Frankrijk', 'la France', ''], ['Spanje', 'l\'Espagne', ''],
      ['België', 'la Belgique', ''], ['Nederland', 'les Pays-Bas', ''], ['China', 'la Chine', ''],
      ['Engels', 'l\'anglais', ''], ['Duits', 'l\'allemand', ''], ['Frans', 'le français', ''], ['Spaans', 'l\'espagnol', ''], ['Nederlands', 'le néerlandais', ''], ['Chinees', 'le chinois', ''],
    ] },
    { thema: 'Getallen en kleuren', woorden: [
      ['elf', '11', ''], ['twaalf', '12', ''], ['dertien', '13', ''], ['veertien', '14', ''], ['vijftien', '15', ''], ['zestien', '16', ''],
      ['zeventien', '17', ''], ['achttien', '18', ''], ['negentien', '19', ''], ['twintig', '20', ''], ['het cijfer', 'le chiffre', ''], ['het getal', 'le nombre', ''],
      ['groen', 'vert', ''], ['geel', 'jaune', ''], ['rood', 'rouge', ''], ['blauw', 'bleu', ''], ['oranje', 'orange', ''], ['paars', 'violet', ''],
      ['de kleur', 'la couleur', ''], ['samen', 'ensemble', ''],
    ] },
    { thema: 'Andere woorden', woorden: [
      ['het raadsel', 'l\'énigme', ''], ['oplossen', 'résoudre', ''], ['verstoppen (verstopt)', 'cacher (caché)', ''], ['kwijt', 'perdu', ''],
      ['op slot', 'fermé à clé', ''], ['brengen', 'apporter', ''], ['gaan', 'aller', ''], ['geen', 'pas de', ''], ['niet', 'pas, ne… pas', ''],
      ['zoeken', 'chercher', ''], ['schrijven', 'écrire', ''], ['de hulp', 'l\'aide', ''], ['eerst', 'd\'abord', ''], ['dan', 'puis', ''],
      ['elk, elke', 'chaque', ''], ['niemand', 'personne', ''], ['zonder', 'sans', ''], ['alleen', 'seulement', ''], ['slim', 'malin', ''],
      ['verder', 'plus loin', ''], ['geschoven', 'décalé', ''], ['de plaats', 'la place', ''], ['door elkaar', 'mélangé', ''], ['eten (geven)', '(donner à) manger', ''], ['inpakken', 'emballer', ''],
      ['hoeveel', 'combien', ''], ['welk, welke', 'quel, quelle', ''], ['wie', 'qui', ''], ['waarheen', 'vers où', ''], ['daar', 'là', ''],
      ['spreken', 'parler', ''], ['lezen (lees)', 'lire', ''], ['maken (maak)', 'fabriquer, faire', ''], ['lachen (hij lacht)', 'rire (il rit)', ''], ['slapen', 'dormir', ''],
      ['warm, warme', 'chaud, chaude', ''], ['allemaal', 'tous', ''], ['het werk', 'le travail', ''], ['wel', 'si, bien', ''], ['komen (komt)', 'venir (vient)', ''], ['het probleem', 'le problème', ''], ['de weg', 'le chemin', ''], ['een beetje', 'un peu', ''], ['welkom', 'bienvenu', ''],
    ] },
  ],
};
