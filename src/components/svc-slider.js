// src/components/svc-slider.js — cartes Expertises et Pourquoi en slider Swiper
// sous 992px (tablette, mobile). Au-dessus, la grille Webflow d'origine.
//
// STRUCTURE (composants « Sous-service - Expertises / Pourquoi », template
// Services) :
//   [data-svc-expertises] .svc_exp_grid > .svc_exp_card   (cartes)
//   [data-svc-benefits]   .svc_benefits > .svc_benefit    (cartes)
// Rien à poser dans Webflow : le JS entoure la grille d'un .svc_swiper, lui
// ajoute les classes Swiper (swiper-wrapper / swiper-slide) et crée sous le
// slider deux flèches centrées, celles du carrousel de cas clients
// (.cslider_nav / .cslider_arrow, styles Webflow).
// Carte en cours centrée (dès la première), voisines visibles de chaque côté.
// Toutes les cartes ont la même largeur et la même hauteur (_services.scss).
// Les cartes masquées (display:none) ne deviennent pas des slides.
// Swiper est chargé à la demande (utils/swiper.js), seulement sous 992px.

import { prefersReducedMotion } from "../utils/motion.js";
import { t } from "../utils/i18n.js";
import { loadSwiper } from "../utils/swiper.js";
import { requestScrollRefresh } from "../utils/scroll-refresh.js";

const GRIDS = "[data-svc-expertises] .svc_exp_grid, [data-svc-benefits] .svc_benefits";
const MOBILE = "(max-width: 991px)";

// Mêmes flèches que le carrousel de cas clients (classe Webflow .cslider_arrow)
const ARROWS = {
  prev: "M19 12H5M11 6l-6 6 6 6",
  next: "M5 12h14M13 6l6 6-6 6",
};

function button(dir) {
  const el = document.createElement("button");
  el.type = "button";
  el.className = `cslider_arrow svc_swiper_arrow is-${dir}`;
  el.innerHTML = `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="${ARROWS[dir]}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return el;
}

function setup(grid, media) {
  const cards = [...grid.children];
  if (cards.length < 2) return;
  grid.setAttribute("data-svc-slider-ready", "");

  // Conteneur Swiper autour de la grille, contrôles juste après
  const shell = document.createElement("div");
  shell.className = "svc_swiper";
  grid.before(shell);
  shell.append(grid);

  const prev = button("prev");
  const next = button("next");
  const nav = document.createElement("div");
  nav.className = "cslider_nav svc_swiper_nav";
  nav.append(prev, next);
  shell.after(nav);

  let swiper = null;

  const enable = () => {
    if (swiper) return;
    shell.classList.add("swiper");
    grid.classList.add("swiper-wrapper");
    cards.forEach((card) => {
      if (getComputedStyle(card).display !== "none") card.classList.add("swiper-slide");
    });
    swiper = new window.Swiper(shell, {
      slidesPerView: "auto",
      centeredSlides: true,
      spaceBetween: 28,
      breakpoints: { 768: { spaceBetween: 36 } },
      speed: prefersReducedMotion() ? 0 : 500,
      grabCursor: true,
      watchOverflow: true,
      navigation: { prevEl: prev, nextEl: next },
      a11y: {
        prevSlideMessage: t("slider.prev"),
        nextSlideMessage: t("slider.next"),
      },
    });
  };

  const disable = () => {
    if (!swiper) return;
    swiper.destroy(true, true);
    swiper = null;
    shell.classList.remove("swiper");
    grid.classList.remove("swiper-wrapper");
    cards.forEach((card) => card.classList.remove("swiper-slide"));
  };

  // Swiper n'est chargé que sous 992px (au-dessus, la grille Webflow suffit)
  const update = () => {
    if (!media.matches) return disable();
    loadSwiper()
      .then(() => {
        if (!media.matches || swiper) return;
        enable();
        requestScrollRefresh(); // la grille devient un slider : hauteur modifiée
      })
      .catch((e) => console.warn("[Blinked]", e.message));
  };
  update();
  media.addEventListener("change", update);
}

export function initSvcSlider(root = document) {
  const media = window.matchMedia(MOBILE);
  root.querySelectorAll(GRIDS).forEach((grid) => {
    if (!grid.hasAttribute("data-svc-slider-ready")) setup(grid, media);
  });
}
