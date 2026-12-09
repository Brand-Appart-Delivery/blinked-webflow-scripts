// Footer — mention légale sous la newsletter.
//
// STRUCTURE (Webflow, composant Footer) :
//   p.footer_newsletter-legal   « En vous inscrivant, vous acceptez notre
//                                 politique de confidentialité. »
//   .footer_info_links a        lien vers la page de confidentialité (bas du footer)
//
// Le texte est un paragraphe simple : on transforme « politique de
// confidentialité » (ou « privacy policy ») en lien, avec l'adresse du lien
// déjà présent en bas du footer (pas d'URL en dur).

const LEGAL = ".footer_newsletter-legal";
const PRIVACY_LINK =
  '.footer_info_links a[href*="confidentialite"], .footer_info_links a[href*="privacy"]';
const WORDS = /politique de confidentialité|privacy policy/i;

export function initFooterLegal(root = document) {
  root.querySelectorAll(LEGAL).forEach((p) => {
    if (p.querySelector("a")) return; // déjà un lien (posé dans Webflow)

    const footer = p.closest("footer") || root;
    const source = footer.querySelector(PRIVACY_LINK);
    if (!source) return;

    // On cherche le nœud texte qui contient les mots
    const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const match = node.data.match(WORDS);
      if (!match) continue;

      const after = node.splitText(match.index);
      after.splitText(match[0].length);

      const link = document.createElement("a");
      link.href = source.getAttribute("href");
      link.className = "footer_legal-link";
      link.textContent = after.data;
      after.replaceWith(link);
      return;
    }
  });
}
