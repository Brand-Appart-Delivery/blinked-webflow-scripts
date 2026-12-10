// Compteur Finsweet List : accorde le mot qui suit le nombre (« 1 mot »,
// « 12 mots »).
//
// STRUCTURE (Webflow, page Lexique) :
//   <div>
//     <span fs-list-element="items-count">XX</span> mots
//   </div>
// Finsweet remplace « XX » par le nombre de résultats mais n'accorde pas le
// texte qui suit. Le mot est celui saisi dans Webflow (au pluriel) : on retire
// son « s » final quand le nombre vaut 0 ou 1 (règle française), on le remet
// sinon. Rien à configurer.

const COUNT = '[fs-list-element="items-count"]';

export function initItemsCount(root = document) {
  root.querySelectorAll(COUNT).forEach((count) => {
    const word = count.nextSibling;
    if (!word || word.nodeType !== Node.TEXT_NODE) return;

    // Mot au pluriel tel que saisi dans Webflow (ex. « mots »)
    const match = word.data.match(/^(\s*)(\S+s)(.*)$/s);
    if (!match) return;
    const [, space, plural, rest] = match;
    const singular = plural.slice(0, -1);

    const update = () => {
      const n = parseInt(count.textContent, 10);
      if (Number.isNaN(n)) return;
      const next = space + (n <= 1 ? singular : plural) + rest;
      if (word.data !== next) word.data = next;
    };

    update();
    new MutationObserver(update).observe(count, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  });
}
