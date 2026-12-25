// Un personnage décrit en quelques mots dans chapitre.txt : « trui=red, broek=blue, coiffure=longs, cheveux=blonds ».
// Sert de modèle à « Lis et dessine » et de mannequin à « Habille le personnage » (cahier 7.4 et 7.9).
// À gauche du « = » : un vêtement (en néerlandais ou en anglais), « barbe », ou une pièce du héros (coiffure, cheveux, lunettes…) ;
// à droite : une couleur (les noms de « couleur: ») ou le nom du choix dans js/heros.js (« longs », « rondes »).
import { PIECES, dessinerPersonnage } from './heros.js?v=1c477f7f';
import { couleurIndice } from './donnees.js?v=1c477f7f';

const VETEMENTS = {
  trui: (c) => ({ haut: 'pull', couleur: c }),
  't-shirt': (c) => ({ haut: 'tshirt', couleur: c }),
  hemd: (c) => ({ haut: 'chemise', couleur: c }),
  jurk: (c) => ({ haut: 'robe', couleur: c }),
  jas: (c) => ({ haut: 'veste', veste: c, couleur: '#ffffff' }),
  broek: (c) => ({ bas: 'jogging', couleurBas: c }),
  short: (c) => ({ bas: 'short', couleurBas: c }),
  rok: (c) => ({ bas: 'jupe', couleurBas: c }),
  schoenen: (c) => ({ chaussures: 'baskets', couleurChaussures: c }),
  laarzen: (c) => ({ chaussures: 'bottes', couleurChaussures: c }),
  sokken: (c) => ({ chaussettes: c }),
  sjaal: (c) => ({ echarpe: c }),
  pet: (c) => ({ casquette: c }),
};
const ANGLAIS = { jumper: 'trui', shirt: 'hemd', dress: 'jurk', jacket: 'jas', trousers: 'broek', shorts: 'short', skirt: 'rok', shoes: 'schoenen',
  boots: 'laarzen', socks: 'sokken', scarf: 'sjaal', cap: 'pet' };

export const habit = (nom) => VETEMENTS[nom] || VETEMENTS[ANGLAIS[nom]];

// « clé=valeur, clé=valeur » -> { valeurs, erreurs } (erreurs : pour la page de contrôle, jamais montrées à l'enfant).
export function lirePersonne(texte) {
  const valeurs = {};
  const erreurs = [];
  for (const mot of texte.split(',').map((x) => x.trim()).filter(Boolean)) {
    const [cle, valeur = ''] = mot.split('=').map((x) => x.trim());
    const piece = PIECES.find((p) => p.cle === cle);
    const choix = piece?.choix.find((c) => c.nom === valeur);
    const couleur = couleurIndice(`couleur:${valeur}`);
    if (habit(cle) && couleur) Object.assign(valeurs, habit(cle)(couleur));
    else if (choix) valeurs[cle] = choix.v;
    else if ((piece || cle === 'barbe') && couleur) valeurs[cle] = couleur;
    else erreurs.push(mot);
  }
  return { valeurs, erreurs };
}

// Le dessin (texte SVG fabriqué par le site, sans donnée venue de l'extérieur). `tenue` : des valeurs en plus.
export function dessinPersonne(texte, tenue = {}) {
  const v = { ...tenue, ...lirePersonne(texte).valeurs };
  if (!v.bas && (v.chaussettes || v.haut === 'robe')) v.bas = 'short'; // un pantalon cacherait les chaussettes, et dépasserait de la robe
  return dessinerPersonnage(v);
}
