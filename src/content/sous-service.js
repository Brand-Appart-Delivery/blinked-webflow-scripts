// src/content/sous-service.js — fiche sous-service (template CMS « Sous-services », /expertises/…).
//
// Le corps de la page est un rich text (champ « Contenu ») où l'on insère les
// composants « Sous-service - … » (Intro, Problème, Expertises, Angle,
// Pourquoi, FAQ). L'éditeur du CMS ajoute des paragraphes vides entre et après
// les composants : on les retire pour ne pas créer d'espaces parasites.
//
// STRUCTURE (Webflow) :
//   [data-ss-contenu]        le rich text lié au champ « Contenu »
// Styles : _sous-service.scss.

// Paragraphe vide : rien d'autre que des espaces ou des caractères invisibles
function isEmptyParagraph(p) {
  return p.textContent.replace(/[\s​-‍﻿]/g, "") === "" && !p.querySelector("img, iframe, video");
}

export function initSousService(root = document) {
  root.querySelectorAll("[data-ss-contenu]:not([data-ss-contenu-ready])").forEach((contenu) => {
    contenu.setAttribute("data-ss-contenu-ready", "");
    contenu.querySelectorAll(":scope > p").forEach((p) => {
      if (isEmptyParagraph(p)) p.remove();
    });
  });
}
