// src/components/checkbox.js — coche qui se dessine dans les cases à cocher.
//
// STRUCTURE (Webflow) : case à cocher personnalisée de Webflow
// (.w-checkbox-input--inputType-custom, ex. formulaire contact). Rien à
// poser : le JS ajoute dans chaque case un petit SVG de coche. Webflow
// ajoute .w--redirected-checked quand la case est cochée : le CSS trace
// alors la coche (stroke-dashoffset) et fait rebondir la case.
// Sans JS, l'image de coche Webflow reste affichée.
// Styles : _checkbox.scss.

const CHECK = "M3.5 9.5l3.5 3.5 7.5-8";

export function initCheckbox(root = document) {
  root.querySelectorAll(".w-checkbox-input--inputType-custom:not([data-check-ready])").forEach((box) => {
    box.setAttribute("data-check-ready", "");
    box.insertAdjacentHTML(
      "beforeend",
      `<svg class="checkbox_check" viewBox="0 0 18 18" aria-hidden="true" focusable="false"><path d="${CHECK}" pathLength="1"/></svg>`,
    );
  });
}
