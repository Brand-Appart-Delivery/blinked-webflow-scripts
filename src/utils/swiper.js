// src/utils/swiper.js — Swiper chargé à la demande.
// Seules quelques pages ont un slider (équipe, sous-services) : on ne charge
// Swiper (JS + CSS) que si la page en a besoin, au lieu de le bloquer dans le
// head de toutes les pages.
// Compatible avec l'ancien head code : si Webflow a déjà chargé Swiper, on
// le réutilise tel quel.

import { loadScript, loadStyle } from "./load-asset.js";

const BASE = "https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min";

let pending = null;

// Promesse résolue avec window.Swiper (rejetée si le CDN ne répond pas)
export function loadSwiper() {
  if (window.Swiper) return Promise.resolve(window.Swiper);
  if (!pending) {
    const cssInHead = document.querySelector('link[href*="swiper-bundle"]');
    pending = Promise.all([
      loadScript(`${BASE}.js`),
      cssInHead ? null : loadStyle(`${BASE}.css`),
    ]).then(() => window.Swiper);
  }
  return pending;
}
