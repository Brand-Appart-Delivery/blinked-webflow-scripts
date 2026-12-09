// src/components/custom-select.js — liste déroulante aux couleurs du site.
//
// STRUCTURE (Webflow) : un <select> natif, ex. le filtre « catégories » de la
// page Blog (.select-wrapper > select[fs-list-field="categories"], filtré par
// Finsweet List). Cibles : les select de .select-wrapper, ou tout select
// avec data-select.
//
// Le select natif reste dans la page (masqué) : Finsweet lit sa valeur. Le
// JS ajoute à côté un bouton + une liste (rôle listbox) ; choisir une option
// change la valeur du select et déclenche « input » + « change ».
//
// Filtre Finsweet : les options sans article dans la liste sont retirées
// (la liste des catégories vient du CMS, certaines n'ont aucun article).
//
// Clavier : flèches, Début / Fin, Entrée / Espace pour choisir, Échap pour
// fermer. Styles : _custom-select.scss.

import { t } from "../utils/i18n.js";

const SELECT = ".select-wrapper select, select[data-select]";
let uid = 0;

export function initCustomSelect(root = document) {
  root.querySelectorAll(SELECT).forEach((select) => {
    if (select.hasAttribute("data-select-ready")) return;
    select.setAttribute("data-select-ready", "");
    removeEmptyOptions(select);
    build(select);
  });
}

// Retire les catégories qui n'ont aucun article dans la liste Finsweet liée
function removeEmptyOptions(select) {
  const field = select.getAttribute("fs-list-field");
  const form = select.closest('[fs-list-element="filters"]');
  if (!field || !form) return;

  const scope = form.closest(".w-dyn-list, section, main") || document;
  const list = scope.querySelector('[fs-list-element="list"]') || document.querySelector('[fs-list-element="list"]');
  if (!list) return;

  const used = new Set(
    [...list.querySelectorAll(`[fs-list-field="${field}"]`)].map((el) => el.textContent.trim()),
  );
  if (!used.size) return; // liste vide ou pas encore rendue : on ne touche à rien

  [...select.options].forEach((option) => {
    if (option.value && !used.has(option.value.trim())) option.remove();
  });
}

function build(select) {
  const id = `cselect-${++uid}`;
  const wrap = document.createElement("div");
  wrap.className = "cselect";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "cselect_button";
  button.setAttribute("aria-haspopup", "listbox");
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", `${id}-list`);
  button.setAttribute("aria-label", select.getAttribute("aria-label") || t("select.label"));
  button.innerHTML =
    '<span class="cselect_value"></span>' +
    '<span class="cselect_chevron" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';

  const listbox = document.createElement("ul");
  listbox.className = "cselect_list";
  listbox.id = `${id}-list`;
  listbox.setAttribute("role", "listbox");
  listbox.tabIndex = -1;
  // Lenis (scroll fluide) intercepte la molette : la liste défile en natif
  listbox.setAttribute("data-lenis-prevent", "");

  const items = [...select.options].map((option, index) => {
    const li = document.createElement("li");
    li.className = "cselect_option";
    li.id = `${id}-opt-${index}`;
    li.setAttribute("role", "option");
    li.textContent = option.textContent.trim();
    li.dataset.value = option.value;
    listbox.append(li);
    return li;
  });

  wrap.append(button, listbox);
  select.after(wrap);
  select.classList.add("cselect_native");
  select.tabIndex = -1;
  select.setAttribute("aria-hidden", "true");
  select.closest(".select-wrapper")?.classList.add("is-custom");

  let active = 0;

  const sync = () => {
    const index = Math.max(0, select.selectedIndex);
    button.querySelector(".cselect_value").textContent = items[index]?.textContent || "";
    items.forEach((li, i) => li.setAttribute("aria-selected", String(i === index)));
    wrap.classList.toggle("has-value", Boolean(select.value));
  };

  const setActive = (index) => {
    active = Math.min(items.length - 1, Math.max(0, index));
    items.forEach((li, i) => li.classList.toggle("is-active", i === active));
    listbox.setAttribute("aria-activedescendant", items[active].id);
    items[active].scrollIntoView({ block: "nearest" });
  };

  const open = () => {
    wrap.classList.add("is-open");
    button.setAttribute("aria-expanded", "true");
    setActive(Math.max(0, select.selectedIndex));
    listbox.focus({ preventScroll: true });
    document.addEventListener("pointerdown", onOutside);
  };

  // Au clavier, le focus revient sur le bouton (avec la teinte de focus) ;
  // à la souris aussi, mais sans teinte (focusVisible: false).
  const close = (focusButton = true, byPointer = false) => {
    wrap.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
    document.removeEventListener("pointerdown", onOutside);
    if (focusButton) button.focus({ preventScroll: true, focusVisible: !byPointer });
  };

  const choose = (index, byPointer = false) => {
    if (select.selectedIndex !== index) {
      select.selectedIndex = index;
      select.dispatchEvent(new Event("input", { bubbles: true }));
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
    sync();
    close(true, byPointer);
  };

  const onOutside = (event) => {
    if (!wrap.contains(event.target)) close(false);
  };

  button.addEventListener("click", (event) => {
    if (wrap.classList.contains("is-open")) close(true, event.detail > 0);
    else open();
  });

  button.addEventListener("keydown", (event) => {
    if (["ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      open();
    }
  });

  listbox.addEventListener("keydown", (event) => {
    const moves = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: items.length - 1 };
    if (event.key in moves) {
      event.preventDefault();
      setActive(moves[event.key]);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(active);
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "Tab") {
      close(false);
    }
  });

  listbox.addEventListener("click", (event) => {
    const li = event.target.closest(".cselect_option");
    if (li) choose(items.indexOf(li), true);
  });

  listbox.addEventListener("pointermove", (event) => {
    const li = event.target.closest(".cselect_option");
    if (li) setActive(items.indexOf(li));
  });

  // Valeur changée ailleurs (bouton « réinitialiser » de Finsweet…)
  select.addEventListener("change", sync);
  select.form?.addEventListener("reset", () => setTimeout(sync));

  sync();
}
