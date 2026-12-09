// src/core/core.js — démarrage global : scroll fluide (Lenis, optionnel) + ancres.
import { requestScrollRefresh } from "../utils/scroll-refresh.js";
import { prefersReducedMotion } from "../utils/motion.js";
import { initOverscroll } from "./overscroll.js";
import { initPageLoad } from "./page-load.js";
import { initTouchHover } from "./touch-hover.js";
import { loadScript, loadStyle } from "../utils/load-asset.js";

// false = scroll natif. true = Lenis (le script Lenis doit être chargé dans Webflow).
const SMOOTH_SCROLL_ENABLED = false;

// Pages en scroll fluide (Lenis chargé à la demande depuis jsDelivr, notre
// version). D'abord réservé aux fiches cas client ([data-dark-hero]), étendu
// à tout le site le 2026-11-24. Pour revenir en arrière : "[data-dark-hero]".
const SMOOTH_PAGES = "body";
const LENIS_VERSION = "1.1.20";
const LENIS_JS = `https://cdn.jsdelivr.net/npm/lenis@${LENIS_VERSION}/dist/lenis.min.js`;
const LENIS_CSS = `https://cdn.jsdelivr.net/npm/lenis@${LENIS_VERSION}/dist/lenis.css`;

// Élément fixe en haut de page dont on tient compte pour le scroll vers une ancre.
const NAV_SELECTOR = ".navbar9_component";

// Zones qui défilent seules : Lenis les laisse au scroll natif
// (data-lenis-prevent). Menu mobile plein écran (_nav.scss).
const LENIS_PREVENT = ".w-nav-menu";

const ANCHOR_DURATION = 2; // secondes
const HASH_LOAD_DELAY = 400; // ms avant le scroll animé à l'arrivée avec un #hash

let lenisInstance = null;

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function getAnchorOffset() {
  const nav = document.querySelector(NAV_SELECTOR);
  return nav ? -nav.getBoundingClientRect().height : 0;
}

function scrollToHash(hash, { instant = false } = {}) {
  if (!hash || hash === "#") return false;
  let target = null;
  try {
    target = document.querySelector(hash);
  } catch (e) {
    return false;
  }
  if (!target) return false;

  const offset = getAnchorOffset();
  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      offset,
      duration: instant ? 0 : ANCHOR_DURATION,
      easing: easeInOutCubic,
      immediate: instant,
      force: true, // Lenis ignore scrollTo() quand il est arrêté (menu ouvert)
    });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: instant ? "auto" : "smooth" });
  }
  return true;
}

function initAnchors() {
  // Phase de capture : passe avant le gestionnaire d'ancres de Webflow.
  document.addEventListener(
    "click",
    (e) => {
      const link = e.target.closest && e.target.closest("a[href*='#']");
      if (!link) return;
      const url = new URL(link.href, window.location.href);
      const samePage = url.origin === location.origin && url.pathname === location.pathname;
      if (!samePage || !url.hash || url.hash === "#") return;
      if (scrollToHash(url.hash)) {
        e.preventDefault();
        e.stopPropagation();
        history.pushState(null, "", url.hash);
      }
    },
    true,
  );

  // Arrivée sur la page avec un #hash : même scroll animé qu'un clic.
  if (window.location.hash) {
    const hash = window.location.hash;
    window.scrollTo(0, 0);
    const go = () => {
      if (window.scrollY > 50) return; // l'utilisateur a déjà scrollé
      scrollToHash(hash);
      // Recalage : les images lazy peuvent avoir décalé la cible
      setTimeout(() => scrollToHash(hash, { instant: true }), ANCHOR_DURATION * 1000 + 100);
    };
    const start = () => setTimeout(go, HASH_LOAD_DELAY);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
  }
}

// Seul endroit où Lenis est créé et branché sur GSAP / ScrollTrigger.
export function initLenis(force = false) {
  if (lenisInstance) return lenisInstance;
  if ((!SMOOTH_SCROLL_ENABLED && !force) || typeof window.Lenis === "undefined") return null;
  if (prefersReducedMotion()) return null;

  // Sans ça, Lenis capte la molette dans le menu mobile et fait défiler la
  // page derrière au lieu du menu.
  document.querySelectorAll(LENIS_PREVENT).forEach((el) => el.setAttribute("data-lenis-prevent", ""));

  // Un Lenis cassé (autre version chargée par Webflow) ne doit pas bloquer
  // le reste du JS : sans lui, on garde le scroll natif.
  try {
    lenisInstance = new window.Lenis({ duration: 1.2, smoothWheel: true, anchors: false });
  } catch (error) {
    console.warn("[Blinked] Lenis :", error);
    lenisInstance = null;
    return null;
  }

  const hasGsap = typeof window.gsap !== "undefined";
  if (hasGsap) {
    if (typeof window.ScrollTrigger !== "undefined") {
      window.gsap.registerPlugin(window.ScrollTrigger);
      lenisInstance.on("scroll", window.ScrollTrigger.update);
    }
    window.gsap.ticker.add((time) => lenisInstance.raf(time * 1000));
    window.gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (time) => {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  // Hauteur de page qui change (accordéons, lazy loading, listes CMS) :
  // recalcul regroupé, seulement si la hauteur a vraiment changé.
  if (typeof ResizeObserver !== "undefined") {
    let lastHeight = 0;
    let timer = null;
    new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const height = document.body.scrollHeight;
        if (height === lastHeight) return;
        lastHeight = height;
        lenisInstance.resize();
        requestScrollRefresh(0);
      }, 150);
    }).observe(document.body);
  }

  return lenisInstance;
}

// Scroll fluide sur les pages SMOOTH_PAGES (Lenis chargé si absent)
function initSmoothPage() {
  if (lenisInstance || prefersReducedMotion() || !document.querySelector(SMOOTH_PAGES)) return;
  // Notre version de Lenis, chargée après coup (celle déjà présente sur la
  // page peut être cassée) ; tout le reste du JS est déjà démarré.
  loadStyle(LENIS_CSS).catch(() => {});
  loadScript(LENIS_JS)
    .then(() => {
      if (initLenis(true)) requestScrollRefresh(0);
    })
    .catch((error) => console.warn("[Blinked] Lenis :", error));
}

export function getLenis() {
  return lenisInstance;
}

export function initCore() {
  initPageLoad(); // retour en haut au rechargement + images sans lazy-load
  // Enregistrement unique de ScrollTrigger, partagé par tous les modules.
  if (typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }
  initLenis();
  initSmoothPage();
  initAnchors();
  initOverscroll();
  initTouchHover(); // pas de :hover « collé » au tap sur écran tactile
}
