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
// Titres d'étapes : la parenthèse finale (« (J15–J30) ») ne se coupe pas au
// tiret sur mobile ; elle passe entière à la ligne si besoin.
//
// Composant « Sous-service - Intro » : un chiffre du bandeau peut contenir un
// mot ou une unité (« 4 inventaires », « 5 k€/mois »). On sépare la partie
// chiffrée (affichée en grand) du reste (affiché plus petit). Un chiffre seul
// (« 13 % », « −30 à 50 % ») n'est pas découpé.
//
// Composant « Sous-service - Pourquoi » utilisé comme méthode en étapes : si le
// sous-titre d'un argument est « Étape 01 » (ou « Step 1 »), le numéro remplace
// l'icône dans le rond orange et la ligne du sous-titre est retirée.
//
// STRUCTURE (Webflow) :
//   [data-ss-contenu]        le rich text lié au champ « Contenu »
//   [data-ss-tags]           bloc des tags d'une étape (composant Étapes)
//   [data-ss-num]            chiffre d'un point du bandeau (composant Intro)
//   [data-svc-benefits] .svc_benefit      carte du composant Pourquoi, avec
//     .svc_icon (rond de l'icône) et .svc_benefit_sub (sous-titre)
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

// « Activation (J15–J30) » -> « Activation <span class="ss_nowrap">(J15–J30)</span> »
function keepParenTogether(title) {
  if (title.children.length) return;
  const match = title.textContent.match(/^(.*?)(\([^()]+\))\s*$/);
  if (!match) return;
  title.textContent = match[1];
  const span = document.createElement("span");
  span.className = "ss_nowrap";
  span.textContent = match[2];
  title.appendChild(span);
}

// « Étape 01 », « Step 2 » -> « 01 », « 02 » ; null si ce n'est pas une étape
const STEP_RE = /^(?:étape|etape|step)\s*0*(\d{1,2})$/i;
function stepNumber(text) {
  const match = text.trim().match(STEP_RE);
  return match ? match[1].padStart(2, "0") : null;
}

// Carte « Pourquoi » en mode étape : numéro dans le rond, sous-titre retiré
function stepBenefit(card) {
  const sub = card.querySelector(".svc_benefit_sub");
  const icon = card.querySelector(".svc_icon");
  const num = sub && stepNumber(sub.textContent);
  if (!num || !icon) return;
  icon.textContent = "";
  icon.classList.add("is-step");
  const span = document.createElement("span");
  span.className = "ss_step_badge";
  span.textContent = num;
  icon.appendChild(span);
  icon.removeAttribute("aria-hidden");
  icon.setAttribute("aria-label", sub.textContent.trim()); // « Étape 01 » lu par les lecteurs d'écran
  icon.setAttribute("role", "img");
  sub.remove();
}

export function initSousService(root = document) {
  root.querySelectorAll("[data-svc-benefits] .svc_benefit:not([data-ss-step-ready])").forEach((card) => {
    card.setAttribute("data-ss-step-ready", "");
    stepBenefit(card);
  });

  root.querySelectorAll("[data-ss-tags]:not([data-ss-tags-ready])").forEach((block) => {
    block.setAttribute("data-ss-tags-ready", "");
    splitTags(block);
  });

  root.querySelectorAll("[data-ss-steps] .ss_step h3:not([data-ss-title-ready])").forEach((title) => {
    title.setAttribute("data-ss-title-ready", "");
    keepParenTogether(title);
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
