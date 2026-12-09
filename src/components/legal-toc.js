// src/components/legal-toc.js — sommaire des pages légales, comme les articles.
//
// STRUCTURE (Webflow, pages Mentions légales / Politique de confidentialité / CGV) :
//   .juridique-content
//     .juridique-item_coontent
//       .rich-text-juridique (rich text)   les sections sont des titres h2
//
// Rien à poser : le JS lit les h2 du rich text, leur donne un id et ajoute
// en tête de .juridique-content un aside avec les classes du sommaire des
// articles (.content_sidebar, .content27_*), donc le même style.
//   - Desktop : colonne à gauche, collante, section en cours soulignée
//     (.w--current, style Webflow des articles).
//   - Sous 992px : bloc « Sommaire » repliable au-dessus du texte, refermé
//     après un clic sur un lien.
// Le scroll vers la section est fait par core.js (ancres, décalage du menu).
// Sans au moins 2 titres h2, rien n'est ajouté. Styles : _legal.scss.

import { t } from "../utils/i18n.js";
import { requestScrollRefresh } from "../utils/scroll-refresh.js";

const CONTENT = ".juridique-content";
const RICH_TEXT = ".rich-text-juridique";
const MOBILE = window.matchMedia("(max-width: 991px)");

const CHEVRON =
  '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// « 1. Éditeur du site » -> « editeur-du-site »
const slugify = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/^\s*\d+\s*[.)-]\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function initLegalToc(root = document) {
  root.querySelectorAll(CONTENT).forEach((content) => {
    if (content.hasAttribute("data-legal-toc")) return;
    const richText = content.querySelector(RICH_TEXT);
    const headings = richText ? [...richText.querySelectorAll("h2")] : [];
    if (headings.length < 2) return;
    content.setAttribute("data-legal-toc", "");
    build(content, headings);
  });
}

function build(content, headings) {
  const used = new Set();
  headings.forEach((h) => {
    let id = h.id || slugify(h.textContent) || "section";
    while (used.has(id) || (!h.id && document.getElementById(id))) id += "-2";
    used.add(id);
    h.id = id;
  });

  const aside = document.createElement("aside");
  aside.className = "content_sidebar legal-toc";
  aside.setAttribute("aria-label", t("toc.title"));

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "content27_sidebar-heading legal-toc_toggle";
  toggle.innerHTML = `<span class="heading-style-h5">${t("toc.title")}</span><span class="content27_accordion-icon legal-toc_icon">${CHEVRON}</span>`;

  const panel = document.createElement("div");
  panel.className = "legal-toc_panel";
  panel.id = `legal-toc-${Math.random().toString(36).slice(2, 8)}`;
  toggle.setAttribute("aria-controls", panel.id);

  const list = document.createElement("nav");
  list.className = "content27_link-content legal-toc_list";
  list.setAttribute("aria-label", t("toc.title"));

  const links = headings.map((h) => {
    const wrapper = document.createElement("div");
    wrapper.className = "content27_link-wrapper is-h2";
    const a = document.createElement("a");
    a.className = "content27_link";
    a.href = `#${h.id}`;
    a.innerHTML = `<span class="content_text"></span>`;
    a.firstChild.textContent = h.textContent.trim();
    wrapper.append(a);
    list.append(wrapper);
    return a;
  });

  panel.append(list);
  aside.append(toggle, panel);
  content.prepend(aside);

  // --- Repli mobile ----------------------------------------------------------
  const setOpen = (open, { instant = false } = {}) => {
    aside.classList.toggle("is-instant", instant);
    aside.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    if (instant) requestAnimationFrame(() => aside.classList.remove("is-instant"));
    requestScrollRefresh(450);
  };

  const applyMode = () => {
    if (MOBILE.matches) {
      toggle.disabled = false;
      setOpen(false, { instant: true });
    } else {
      // Desktop : simple titre, liste toujours visible
      toggle.disabled = true;
      toggle.removeAttribute("aria-expanded");
      aside.classList.remove("is-open");
    }
  };

  toggle.addEventListener("click", () => setOpen(!aside.classList.contains("is-open")));
  MOBILE.addEventListener("change", applyMode);
  applyMode();

  // Clic sur un lien en mobile : on referme d'un coup AVANT que core.js
  // calcule la position de la section (capture sur window = avant lui).
  window.addEventListener(
    "click",
    (event) => {
      if (MOBILE.matches && links.includes(event.target.closest?.(".content27_link"))) {
        setOpen(false, { instant: true });
      }
    },
    true,
  );

  // --- Section en cours ------------------------------------------------------
  const setCurrent = (index) => {
    links.forEach((a, i) => {
      a.classList.toggle("w--current", i === index);
      if (i === index) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  };

  // La section en cours est le dernier titre passé sous une ligne proche du
  // haut de l'écran (assez haute pour les sections courtes)
  let ticking = false;
  const update = () => {
    ticking = false;
    const line = Math.min(window.innerHeight * 0.3, 160);
    let current = 0;
    headings.forEach((h, i) => {
      if (h.getBoundingClientRect().top <= line) current = i;
    });
    setCurrent(current);
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}
