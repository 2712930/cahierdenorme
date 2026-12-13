// Adapte les pages de 1440 px à la largeur de la fenêtre
function ajuster() {
  const zoom = document.documentElement.clientWidth / 1440;
  document.documentElement.style.setProperty("--zoom", zoom);
}
addEventListener("resize", ajuster);
ajuster();
