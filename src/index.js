// src/index.js — point d'entrée du bundle (compilé en /main.js).
//
// Chaque module exporte initXxx(root = document) et ne fait rien si sa
// section est absente de la page. L'ordre compte :
//   - transformations du contenu CMS (rich text, embeds) avant tout ce qui
//     lit l'article ;
//   - animations et sections épinglées en dernier, mesurées sur la mise en
//     page finale.
// Ajouter une fonctionnalité : créer son fichier, l'importer ici, l'appeler.

import { onReady } from "./utils/on-ready.js";
import { initCore } from "./core/core.js";
import { initSvgInline } from "./content/svg-inline.js";
import { initTitleAccent } from "./content/title-accent.js";
import { initCaseStudy } from "./content/case-study.js";
import { initSousService } from "./content/sous-service.js";
import { initBento } from "./components/bento.js";
import { initSliders } from "./components/sliders.js";
import { initSvcSlider } from "./components/svc-slider.js";
import { initMagnetic } from "./components/magnetic.js";
import { initCasesFilter } from "./components/cases-filter.js";
import { initCasesSlider } from "./components/cases-slider.js";
import { initVideoPlayer } from "./components/video-player.js";
import { initGallery } from "./components/gallery.js";
import { initNavDropdown } from "./components/nav-dropdown.js";
import { initNavScroll } from "./components/nav-scroll.js";
import { initLogoMarquee } from "./components/logo-marquee.js";
import { initAccordion } from "./components/accordion.js";
import { initCheckbox } from "./components/checkbox.js";
import { initFooterLegal } from "./components/footer-legal.js";
import { initCustomSelect } from "./components/custom-select.js";
import { initLegalToc } from "./components/legal-toc.js";
import { initItemsCount } from "./components/items-count.js";
import { initCardsReveal } from "./animations/cards-reveal.js";
import { initImageReveal } from "./animations/image-reveal.js";
import { initParallax, initStoryParallax } from "./animations/parallax.js";
import { initRowsReveal } from "./animations/rows-reveal.js";
import { initFooterLogo } from "./animations/footer-logo.js";
import { initHomeCases } from "./animations/home-cases.js";
import { initTestimonialsSticky } from "./sections/testimonials-sticky.js";

onReady(() => {
  initCore();

  // Contenu CMS
  initSvgInline();
  initTitleAccent();
  initBento(); // avant case-study : retire les cases vides du bento
  initCaseStudy();
  initSousService(); // avant les animations : retire les paragraphes vides

  // Composants
  initSliders();
  initSvcSlider(); // Expertises / Pourquoi en slider sous 992px
  initMagnetic();
  initNavDropdown();
  initNavScroll();
  initLogoMarquee();
  initCasesFilter();
  initCasesSlider();
  initVideoPlayer();
  initGallery();
  initAccordion();
  initCheckbox();
  initCustomSelect(); // filtre catégories du blog
  initLegalToc(); // sommaire des pages légales
  initItemsCount(); // « 1 mot » / « 12 mots » (lexique)

  // Animations et sections (en dernier)
  initCardsReveal();
  initImageReveal();
  initParallax();
  initStoryParallax();
  initRowsReveal();
  initFooterLegal();
  initFooterLogo();
  initHomeCases();
  initTestimonialsSticky();

  // Mise en place terminée : la page peut s'afficher (anti-flash du head
  // code Webflow, webflow/head-code.html)
  window.__blinkedReady?.("js");
});

console.log(`%c[Blinked] main.js — build ${__BUILD_DATE__}`, "color:#7dd3fc");
