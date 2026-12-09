// src/core/touch-hover.js — pas d'effets de survol sur les écrans tactiles.
//
// Sur mobile / tablette, un tap déclenche le :hover et il reste « collé »
// (bouton flèche qui part à moitié, carte orange, zoom…). Le survol n'a pas
// de sens au doigt : on retire les sélecteurs :hover de toutes les feuilles
// de style lisibles :
//   - CSS du Designer Webflow (chargé en crossorigin) ;
//   - CSS collé dans Webflow (Global Styles, embeds, custom code) ;
//   - main.css (le chargeur du head code le charge en crossorigin).
// Les autres parties d'un même sélecteur sont gardées
// (« .a:hover, .a:focus-visible » devient « .a:focus-visible »).
// Une souris (ordinateur, tablette avec trackpad) garde les survols.

import { hasFinePointer } from "../utils/env.js";

// Découpe une liste de sélecteurs sur les virgules du premier niveau
// (pas celles de :is(), :not(), :has()…).
function splitSelectors(text) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === "(") depth++;
    else if (c === ")") depth--;
    else if (c === "," && depth === 0) {
      parts.push(text.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(text.slice(start).trim());
  return parts;
}

// Parcourt les règles (y compris dans @media, @supports…), de la fin vers
// le début pour pouvoir supprimer sans décaler les index.
function stripHover(list) {
  for (let i = list.cssRules.length - 1; i >= 0; i--) {
    const rule = list.cssRules[i];
    if (rule.selectorText && rule.selectorText.includes(":hover")) {
      const kept = splitSelectors(rule.selectorText).filter((s) => !s.includes(":hover"));
      if (kept.length) rule.selectorText = kept.join(", ");
      else list.deleteRule(i);
    } else if (rule.cssRules) {
      stripHover(rule);
    }
  }
}

function stripSheet(sheet) {
  try {
    stripHover(sheet);
  } catch (e) {
    // Feuille d'un autre domaine sans CORS (Swiper…) : illisible, on passe.
  }
}

export function initTouchHover() {
  if (hasFinePointer()) return;

  [...document.styleSheets].forEach(stripSheet);

  // Feuilles encore en chargement (main.css est ajouté par le chargeur) et
  // feuilles ajoutées plus tard.
  const watch = (node) => {
    if (node.tagName === "LINK" && node.rel === "stylesheet") {
      if (node.sheet) stripSheet(node.sheet);
      node.addEventListener("load", () => stripSheet(node.sheet));
    } else if (node.tagName === "STYLE" && node.sheet) {
      stripSheet(node.sheet);
    }
  };
  document.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
    if (!link.sheet) link.addEventListener("load", () => stripSheet(link.sheet), { once: true });
  });
  new MutationObserver((mutations) => {
    mutations.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && watch(n)));
  }).observe(document.head, { childList: true });
}
