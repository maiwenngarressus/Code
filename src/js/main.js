// Menu dépliable (mobile / tablette)
const header = document.querySelector(".site-header");
const burger = header?.querySelector(".site-header-burger");
const menu = document.getElementById("site-menu");

function setMenuOpen(isOpen) {
  header.classList.toggle("is-menu-open", isOpen);
  burger.setAttribute("aria-expanded", String(isOpen));
  burger.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
}

if (header && burger && menu) {
  burger.addEventListener("click", () => {
    setMenuOpen(burger.getAttribute("aria-expanded") !== "true");
  });

  // Un clic sur un lien referme le menu
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });

  // Un clic en dehors referme le menu
  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) setMenuOpen(false);
  });

  // Echap referme le menu et redonne le focus au burger
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      burger.focus();
    }
  });

  // Passage en desktop : on referme le panneau
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (event) => {
    if (event.matches) setMenuOpen(false);
  });
}
