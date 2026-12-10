// src/components/cases-filter.js — recherche + filtre par secteur de la page
// Réalisations, avec la même barre que le Blog.
//
// STRUCTURE (posée dans Webflow, page /realisations) :
//   [data-cases]                         section
//     form[data-cases-filters]           formulaire (classes du Blog :
//                                        .blog-list_filter-wrapper / -form)
//       input[data-cases-search]         champ « Rechercher un cas client »
//       .select-wrapper
//         select[data-cases-select]      liste des secteurs (options créées
//                                        par le JS, stylée par custom-select)
//     Collection List « Réalisations » :
//       [data-cases-card]                carte
//         [data-cases-sector]            secteur(s) de la carte (liste cachée, CMS)
//     [data-cases-empty]                 message « aucun résultat » (masqué)
//       [data-cases-reset]               bouton « Réinitialiser »
//
// Les options du select viennent des secteurs présents sur les cartes : un
// secteur sans cas client n'apparaît donc pas. La recherche porte sur tout
// le texte de la carte (client, accroche, chiffre, secteurs), sans tenir
// compte des accents ni des majuscules.
// Le formulaire reste invisible jusqu'à ce que les options soient créées
// (classe is-ready ; masquage initial dans le head code Webflow).
// Styles : _cases.scss.

import { t } from "../utils/i18n.js";
import { requestScrollRefresh } from "../utils/scroll-refresh.js";
import { prefersReducedMotion } from "../utils/motion.js";

const clean = (text) => (text || "").replace(/\s+/g, " ").trim();

// « Mode & Beauté » -> « mode & beaute » (comparaison sans accents)
const normalize = (text) =>
  clean(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

function getCardSectors(card) {
  return [...card.querySelectorAll("[data-cases-sector]")].map((el) => clean(el.textContent)).filter(Boolean);
}

// Élément à masquer : l'item de la Collection List (sinon la carte elle-même).
const itemOf = (el) => el.closest(".w-dyn-item") || el;

// display: none en ligne : l'attribut hidden perd face aux classes Webflow
// qui posent un display.
function setShown(el, shown) {
  el.style.display = shown ? "" : "none";
}

function animateIn(items) {
  if (!items.length || prefersReducedMotion() || typeof window.gsap === "undefined") return;
  window.gsap.fromTo(
    items,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: "power3.out", clearProps: "opacity,transform" },
  );
}

// Remplit le select : « Tous les secteurs » puis les secteurs, par ordre
// alphabétique.
function fillSelect(select, sectors) {
  select.innerHTML = "";
  select.append(new Option(t("cases.allSectors"), ""));
  sectors.forEach((name) => select.append(new Option(name, name)));
  select.value = "";
}

export function initCasesFilter(root = document) {
  root.querySelectorAll("[data-cases]:not([data-cases-ready])").forEach((section) => {
    section.setAttribute("data-cases-ready", "");

    const form = section.querySelector("[data-cases-filters]");
    const search = section.querySelector("[data-cases-search]");
    const select = section.querySelector("[data-cases-select]");
    const empty = section.querySelector("[data-cases-empty]");
    const reveal = () => form?.classList.add("is-ready");

    const cards = [...section.querySelectorAll("[data-cases-card]")].map((card) => {
      const sectors = getCardSectors(card);
      return { item: itemOf(card), sectors, text: normalize(card.textContent), shown: true };
    });
    if (!cards.length || !form) {
      reveal();
      return;
    }

    if (select) {
      const sectors = [...new Set(cards.flatMap((c) => c.sectors))].sort((a, b) => a.localeCompare(b, "fr"));
      fillSelect(select, sectors);
    }
    if (search && !search.placeholder) search.placeholder = t("cases.search");
    reveal();

    function apply() {
      const sector = select ? select.value : "";
      const query = search ? normalize(search.value) : "";
      const appeared = [];
      let count = 0;

      cards.forEach((card) => {
        const visible = (!sector || card.sectors.includes(sector)) && (!query || card.text.includes(query));
        setShown(card.item, visible);
        if (visible) count += 1;
        // On n'anime que les cartes qui réapparaissent (pas à chaque touche)
        if (visible && !card.shown) appeared.push(card.item);
        card.shown = visible;
      });

      if (empty) empty.classList.toggle("is-visible", count === 0);
      animateIn(appeared);
      requestScrollRefresh();
    }

    // Pas d'envoi du formulaire Webflow : Entrée dans le champ est bloquée,
    // et l'envoi est stoppé en phase de capture (avant le script Webflow,
    // branché sur le formulaire lui-même)
    search?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") e.preventDefault();
    });
    document.addEventListener(
      "submit",
      (e) => {
        if (e.target !== form) return;
        e.preventDefault();
        e.stopPropagation();
      },
      true,
    );
    search?.addEventListener("input", apply);
    select?.addEventListener("change", apply);

    section.querySelectorAll("[data-cases-reset]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (search) search.value = "";
        if (select) {
          select.value = "";
          // resynchronise la liste stylée (custom-select) et relance le filtre
          select.dispatchEvent(new Event("change", { bubbles: true }));
        } else {
          apply();
        }
        search?.focus();
      });
    });
  });
}
