(function () {
  "use strict";
  const slides = [
    ["top", "Accueil", "Home"],
    ["about", "À propos", "About"],
    ["certifications", "Certifications", "Certifications"],
    ["skills", "Compétences", "Skills"],
    ["projects", "Projets", "Projects"],
    ["contact", "Contact", "Contact"]
  ].map(([id, fr, en]) => ({ element: document.getElementById(id), id, fr, en }));
  if (slides.some(s => !s.element)) return;

  const header = document.getElementById("site-header");
  const footer = document.querySelector(".site-footer");
  if (footer) {
    footer.setAttribute("role", "contentinfo");
    slides[slides.length - 1].element.appendChild(footer);
  }
  const nav = document.createElement("nav");
  nav.className = "slide-nav";
  nav.innerHTML = '<button type="button" class="slide-arrow slide-prev">←</button><div class="slide-info"><span class="slide-name"></span><div class="slide-dots"></div></div><button type="button" class="slide-arrow slide-next">→</button><button type="button" class="slide-arrow slide-play"></button>';
  document.body.appendChild(nav);
  const prev = nav.querySelector(".slide-prev");
  const next = nav.querySelector(".slide-next");
  const play = nav.querySelector(".slide-play");
  const name = nav.querySelector(".slide-name");
  let active = Math.max(0, slides.findIndex(s => "#" + s.id === location.hash));
  let playing = !new URLSearchParams(location.search).has("preview") && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer;
  const english = () => document.documentElement.lang === "en";
  const label = s => english() ? s.en : s.fr;
  const dots = slides.map((s, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.addEventListener("click", () => go(i, true));
    nav.querySelector(".slide-dots").appendChild(b);
    return b;
  });
  function update() {
    nav.setAttribute("aria-label", english() ? "Page slides" : "Diapos de la page");
    prev.setAttribute("aria-label", english() ? "Previous slide" : "Diapo précédente");
    next.setAttribute("aria-label", english() ? "Next slide" : "Diapo suivante");
    play.textContent = playing ? "Ⅱ" : "▶";
    play.setAttribute("aria-label", playing
      ? (english() ? "Pause automatic slides" : "Mettre le défilement en pause")
      : (english() ? "Resume automatic slides" : "Reprendre le défilement"));
    play.title = play.getAttribute("aria-label");
    name.textContent = (active + 1) + " / " + slides.length + " · " + label(slides[active]);
    dots.forEach((dot, i) => {
      dot.setAttribute("aria-label", label(slides[i]));
      dot.classList.toggle("is-active", i === active);
      if (i === active) dot.setAttribute("aria-current", "step");
      else dot.removeAttribute("aria-current");
    });
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing || document.hidden) return;
    timer = setTimeout(() => {
      if (document.querySelector(".modal-backdrop.open") ||
          document.activeElement.closest("input, textarea, select, [contenteditable]")) {
        schedule();
        return;
      }
      go((active + 1) % slides.length, false);
    }, 3000);
  }
  function go(index, userAction) {
    if (index < 0 || index >= slides.length) return;
    if (index !== active) slides[active].element.hidden = true;
    active = index;
    if (slides[active].id === "contact") playing = false;
    const section = slides[active].element;
    section.hidden = false;
    section.scrollTop = 0;
    slides.forEach((s, i) => { s.element.hidden = i !== active; });
    if (userAction) history.replaceState(null, "", "#" + slides[active].id);
    update();
    schedule();
  }
  function resize() {
    document.documentElement.style.setProperty("--slide-header-height", header.getBoundingClientRect().height + "px");
  }
  prev.addEventListener("click", () => go((active + slides.length - 1) % slides.length, true));
  next.addEventListener("click", () => go((active + 1) % slides.length, true));
  play.addEventListener("click", () => { playing = !playing; update(); schedule(); });
  document.addEventListener("click", e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const index = slides.findIndex(s => "#" + s.id === link.getAttribute("href"));
    if (index < 0) return;
    e.preventDefault();
    go(index, true);
  });
  window.addEventListener("hashchange", () => {
    const index = slides.findIndex(s => "#" + s.id === location.hash);
    if (index >= 0) go(index, false);
  });
  document.addEventListener("keydown", e => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (document.querySelector(".modal-backdrop.open")) return;
    if (e.target.closest("input, textarea, select, [contenteditable], .modal-backdrop")) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); go((active + slides.length - 1) % slides.length, true); }
    if (e.key === "ArrowRight") { e.preventDefault(); go((active + 1) % slides.length, true); }
  });
  document.addEventListener("visibilitychange", schedule);
  document.addEventListener("focusin", e => {
    if (e.target.closest("input, textarea, select, [contenteditable]")) clearTimeout(timer);
  });
  document.addEventListener("focusout", e => {
    if (e.target.closest("input, textarea, select, [contenteditable]")) schedule();
  });
  slides.forEach(s => s.element.addEventListener("scroll", schedule, { passive: true }));
  new MutationObserver(update).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  if (window.ResizeObserver) new ResizeObserver(resize).observe(header);
  window.addEventListener("resize", resize);
  document.body.classList.add("presentation-mode");
  resize();
  go(active, false);
})();
