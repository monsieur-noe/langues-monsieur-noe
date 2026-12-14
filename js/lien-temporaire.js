// Lien temporaire de l'escape game pour le groupe 6 (demandé le 2026-12-14) : visible seulement jusqu'à FIN.
// shortcut: se fie à l'horloge de l'appareil et la page du jeu reste ouverte à son adresse ; à retirer après le 14/12.
const FIN = new Date('2026-12-14T18:30:00+01:00');
const bloc = document.getElementById('lien-temporaire');
if (bloc && new Date() < FIN) {
  bloc.hidden = false;
  // Une page restée ouverte perd aussi tout l'encadré (titre et texte) à l'heure dite.
  setTimeout(() => { bloc.hidden = true; }, FIN - new Date());
}
