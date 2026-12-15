(() => {
  const menu = document.querySelector(".menu-toggle");
  const links = document.querySelector("#nav-links");
  const nav = document.querySelector(".nav");
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
  if (!menu || !links || !nav) return;
  const mobile = window.matchMedia("(max-width: 740px)");
  nav.classList.add("js-menu");
  function setOpen(open) {
    menu.setAttribute("aria-expanded", String(open));
    links.classList.toggle("open", open);
  }
  function sync() {
    menu.hidden = !mobile.matches;
    setOpen(false);
  }
  menu.addEventListener("click", () => setOpen(menu.getAttribute("aria-expanded") !== "true"));
  links.addEventListener("click", (event) => {
    if (event.target.closest("a") && mobile.matches) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      menu.focus();
    }
  });
  mobile.addEventListener("change", sync);
  sync();
})();
