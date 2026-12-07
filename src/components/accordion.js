// src/components/accordion.js — accordéon de toutes les FAQ du site.
//
// Même balisage (classes faq6_*) et même comportement partout :
//   - composant « FAQ » (page Services, template Services, liste CMS) ;
//   - template Sous-services : section FAQ (copie détachée du composant),
//     liste 🔒 FAQs filtrée sur « Sous-service = fiche en cours », triée par « Ordre » ;
//   - FAQ des articles (template Blog Posts, liste CMS multi-réf « FAQ »).
// Plus d'interaction Webflow sur les questions : l'ancienne (IX2) avait ses
// 1er / 2e clics inversés et s'ouvrait au 2e clic.
//
// STRUCTURE :
//   [data-accordion]                    conteneur
//     [data-accordion-item]             une question
//       [data-accordion-trigger]        question cliquable (.faq6_question)
//       [data-accordion-panel]          réponse (.faq6_answer)
//
// OPTIONS :
//   data-accordion="single"   une seule réponse ouverte à la fois
//
// État : classe .is-open sur l'item. Styles : _accordion.scss.
// Accessibilité : la question devient un bouton (role, tabindex,
// aria-expanded, aria-controls), ouvrable au clavier (Entrée / Espace).

import { prefersReducedMotion } from "../utils/motion.js";

let uid = 0;

function setOpen(item, open) {
  const trigger = item.querySelector("[data-accordion-trigger]");
  const panel = item.querySelector("[data-accordion-panel]");
  if (!trigger || !panel) return;

  item.classList.toggle("is-open", open);
  trigger.setAttribute("aria-expanded", String(open));

  // Mouvement réduit : pas d'animation de hauteur
  if (prefersReducedMotion()) {
    panel.style.height = open ? "auto" : "0px";
    return;
  }

  // Animation de la hauteur : de la valeur actuelle vers la hauteur du contenu
  panel.style.height = `${panel.getBoundingClientRect().height}px`;
  requestAnimationFrame(() => {
    panel.style.height = open ? `${panel.scrollHeight}px` : "0px";
  });
}

export function initAccordion(root = document) {
  root.querySelectorAll("[data-accordion]:not([data-accordion-ready])").forEach((accordion) => {
    const items = [...accordion.querySelectorAll("[data-accordion-item]")];
    if (!items.length) return;
    accordion.setAttribute("data-accordion-ready", "");
    const single = accordion.getAttribute("data-accordion") === "single";

    items.forEach((item) => {
      const trigger = item.querySelector("[data-accordion-trigger]");
      const panel = item.querySelector("[data-accordion-panel]");
      if (!trigger || !panel) return;

      uid += 1;
      const panelId = panel.id || `accordion-panel-${uid}`;
      const triggerId = trigger.id || `accordion-trigger-${uid}`;
      panel.id = panelId;
      trigger.id = triggerId;
      trigger.setAttribute("role", "button");
      trigger.setAttribute("tabindex", "0");
      trigger.setAttribute("aria-controls", panelId);
      trigger.setAttribute("aria-expanded", "false");
      panel.setAttribute("role", "region");
      panel.setAttribute("aria-labelledby", triggerId);
      panel.style.height = "0px";

      // Fin d'ouverture : hauteur libre (le texte peut changer de taille)
      panel.addEventListener("transitionend", (e) => {
        if (e.propertyName === "height" && item.classList.contains("is-open")) {
          panel.style.height = "auto";
        }
      });

      const toggle = () => {
        const open = !item.classList.contains("is-open");
        if (open && single) {
          items.forEach((other) => {
            if (other !== item && other.classList.contains("is-open")) setOpen(other, false);
          });
        }
        setOpen(item, open);
      };

      trigger.addEventListener("click", toggle);
      trigger.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });
  });
}
