// Neige qui tombe doucement, en continu, derrière le contenu (demandée par l'enseignant le 2026-12-13) :
// accueil du site en décembre, écran de la lettre, victoire et diplôme de l'escape game de Noël.
// Rien si l'appareil demande moins d'animations. neige(true) l'installe une fois ; neige(false) la retire.
const FLOCON = '<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 3.5l3 3 3-3M9 20.5l3-3 3 3"/>';

export function neige(oui) {
  let couche = document.querySelector('.neige');
  if (!oui || matchMedia('(prefers-reduced-motion: reduce)').matches) return couche?.remove();
  if (couche) return;
  couche = document.createElement('div');
  couche.className = 'neige';
  couche.setAttribute('aria-hidden', 'true');
  for (let k = 0; k < 22; k++) {
    const f = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    f.setAttribute('viewBox', '0 0 24 24');
    f.innerHTML = FLOCON;
    const taille = 12 + Math.random() * 18;
    const duree = 9 + Math.random() * 9;
    f.style.left = `${Math.random() * 100}%`;
    f.style.width = f.style.height = `${taille}px`;
    f.style.setProperty('--dx', `${Math.round((Math.random() - 0.5) * 120)}px`);
    f.style.animationDuration = `${duree}s`;
    f.style.animationDelay = `${-Math.random() * duree}s`; // déjà en train de tomber à l'arrivée
    couche.append(f);
  }
  document.body.append(couche);
}
