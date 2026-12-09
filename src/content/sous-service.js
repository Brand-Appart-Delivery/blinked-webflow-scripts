// src/content/sous-service.js — fiche sous-service (template CMS « Sous-services », /expertises/…).
//
// Le corps de la page est un rich text (champ « Contenu ») où l'on insère les
// composants « Sous-service - … » (Intro, Problème, Expertises, Angle,
// Pourquoi, FAQ). L'éditeur du CMS ajoute des paragraphes vides entre et après
// les composants : on les retire pour ne pas créer d'espaces parasites.
//
// Composant « Sous-service - Étapes » : le champ « tags » est un texte du type
// « Audit · Tracking · CRM ». On le découpe en pastilles (une par tag) ; vide,
// le bloc est retiré.
//
// Composant « Sous-service - Intro » : un chiffre du bandeau peut contenir un
// mot ou une unité (« 4 inventaires », « 5 k€/mois »). On sépare la partie
// chiffrée (affichée en grand) du reste (affiché plus petit). Un chiffre seul
// (« 13 % », « −30 à 50 % ») n'est pas découpé.
//
// STRUCTURE (Webflow) :
//   [data-ss-contenu]        le rich text lié au champ « Contenu »
//   [data-ss-tags]           bloc des tags d'une étape (composant Étapes)
//   [data-ss-num]            chiffre d'un point du bandeau (composant Intro)
// Styles : _sous-service.scss.

// Paragraphe vide : rien d'autre que des espaces ou des caractères invisibles
function isEmptyParagraph(p) {
  return p.textContent.replace(/[\s​-‍﻿]/g, "") === "" && !p.querySelector("img, iframe, video");
}

// « a · b · c » -> <span class="ss_step_tag">a</span>…
function splitTags(block) {
  const tags = block.textContent
    .split("·")
    .map((tag) => tag.trim())
    .filter(Boolean);
  if (!tags.length) {
    block.remove();
    return;
  }
  block.textContent = "";
  tags.forEach((tag) => {
    const span = document.createElement("span");
    span.className = "ss_step_tag";
    span.textContent = tag;
    block.appendChild(span);
  });
}

// Partie chiffrée en tête : signe éventuel, nombre (« 100 000 », « 4,9 »)
// ou plage (« 30 à 50 », « 30–50 »), puis une unité courte collée (%, k€, M…).
const NUM_RE = /^([+\-−–~≈<>]?\s?[x×]?\d[\d.,]*(?:\s\d{3})*(?:\s?(?:à|-|–)\s?\d[\d.,]*(?:\s\d{3})*)?)(.*)$/;
const UNIT_RE = /^\s?(?:%|k€|M€|Md€|€|M|k|K|x|×|h|j|pts?)(?=$|[\s/])/;

// « 5 k€/mois » -> <span class="ss_num_main">5 k€</span><span class="ss_num_rest">/mois</span>
function splitNumber(el) {
  if (el.children.length) return; // déjà mis en forme
  const match = el.textContent.trim().match(NUM_RE);
  if (!match) return;
  let main = match[1];
  let rest = match[2];
  const unit = rest.match(UNIT_RE);
  if (unit) {
    main += unit[0];
    rest = rest.slice(unit[0].length);
  }
  if (!rest.trim()) return; // chiffre seul : rien à découper
  el.textContent = "";
  const big = document.createElement("span");
  big.className = "ss_num_main";
  big.textContent = main;
  const small = document.createElement("span");
  small.className = "ss_num_rest";
  small.textContent = /^\s/.test(rest) ? " " + rest.trim() : rest.trim();
  el.append(big, small);
}

export function initSousService(root = document) {
  root.querySelectorAll("[data-ss-tags]:not([data-ss-tags-ready])").forEach((block) => {
    block.setAttribute("data-ss-tags-ready", "");
    splitTags(block);
  });

  root.querySelectorAll("[data-ss-num]:not([data-ss-num-ready])").forEach((el) => {
    el.setAttribute("data-ss-num-ready", "");
    splitNumber(el);
  });

  root.querySelectorAll("[data-ss-contenu]:not([data-ss-contenu-ready])").forEach((contenu) => {
    contenu.setAttribute("data-ss-contenu-ready", "");
    contenu.querySelectorAll(":scope > p").forEach((p) => {
      if (isEmptyParagraph(p)) p.remove();
    });
  });
}
