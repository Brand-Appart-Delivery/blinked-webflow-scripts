# Pages sous-service (créées le 1/12/2026)

Les 19 pages statiques à la racine (`/google-ads`, `/bing-ads`…, liste et IDs dans
`webflow-structure.md` § 1.1 bis) reprennent le design du template Services, construit
avec des composants à props du groupe **Sous-service**. Le contenu vient du site texte
du client : `https://hilarious-empanada-133dc5.netlify.app/` (même plan pour chaque page).

Page pilote : **Bing Ads** (`/bing-ads`, `6b0f411164c3b634f6e84e02`). Les 15 autres pages sont des **duplications** de Bing (mêmes IDs d'éléments), remplies via les props.
Les anciennes pages vides créées en premier sont renommées « (vide, à supprimer) » (`/vide-…`) : à supprimer dans le Designer.
Les 3 pages parentes (`/agence-sea`, `/agence-sma`, `/agence-programmatique`) attendent
un design.

## Ordre des sections d'une page

`page-wrapper` > Global Styles + `main.main-wrapper` >

| # | Composant | Contenu Netlify | Props principales |
|---|---|---|---|
| 1 | **Sous-service - Hero** (`047a5c13…`) | H1, intro, CTA, carte chiffres du hero | Note, Titre (H1), Texte, boutons (texte + lien), carte (label, chiffre, unité, texte, 3 infos). Contient Logos, courbe et halos (la Nav est posée à part, en tête du template, pour accéder à son slot « Mega menu ») |
| 2 | **Sous-service - Intro** (`ff2627f6…`) | Paragraphe d'intro + bandeau de 4 chiffres | Label, Titre, Texte 1/2, Points titre, 4 points (numéro + texte), point 4 masquable |
| 3 | **Sous-service - Problème** (`c0e5e149…`) | « L'opportunité que vous manquez » (cartes 01-0x) | Label, Titre, Texte, 6 cartes (5 et 6 masquables) |
| 4 | **Sous-service - Expertises** (`bd4c7592…`) | « Notre approche » (6 piliers) | Label, Titre, Texte, 6 expertises (titre, texte, puces séparées par « · ») |
| 5 | **Sous-service - Angle** (`ea7a30d4…`) | « Angle différenciant / mix paid media » | Label, Titre, Texte 1, Texte 2 |
| 6 | **Sous-service - Pourquoi** (`e50c6b75…`) | « Pourquoi Blinked » | Label, Titre, Texte, 5 arguments (titre, sous-titre, texte ; 4 et 5 masquables) |
| 7 | **Section - Cases slider** | « Preuves » (les cas « +XX % » sont remplacés par les vrais cas clients) | Tagline, Titre, Texte ; Collection List Réalisations recréée dans le slot « Cartes » sur chaque page |
| 8 | **Section FAQ** (copie détachée du composant FAQ, plus le composant « Sous-service - FAQ ») | FAQ | Champs « FAQ / Titre » et « FAQ / Texte » de la fiche ; questions = liste 🔒 FAQs filtrée sur « Sous-service = fiche en cours », triée par « Ordre » (migration du 7/12/2026). Section masquée s'il n'y a aucune question. Accordéon : `components/accordion.js` (`data-accordion`) |
| 9 | **Footer + CTA** | CTA final « Parlons-en » | Title, Text, texte du bouton |

SEO de la page : `title` et `meta description` du HTML Netlify.

## Correspondances particulières

- **Google Ads** : pas de bandeau de chiffres → points de l'intro masqués.
- **Stratégie Social Ads** : pas de section « problème » (bloc retiré de la page) ; Expertises = « Les 5 piliers », Angle = « Répartir le budget sur tout le funnel », Pourquoi = « Choisir ses réseaux » ; slider avec les textes par défaut.
- **ChatGPT Ads** (structure Netlify différente, correspondance manuelle) : carte du hero et points = chiffres du bandeau (31 marchés, 15 €/jour, 5-10 %, 40 M€) ; Problème = « Agence ou libre-service » (3 cartes) ; Expertises = « Mesurer ChatGPT Ads… » (4) ; Angle = « Ce que ChatGPT Ads permet… » ; Pourquoi = « Notre méthode » (3 étapes) ; bouton « Cadrer mon pilote ».
- **CTV & DOOH** : 6 étapes dans « Pourquoi », 5 affichées.

## Contenu Netlify non intégré, par page

| Page | Sections laissées de côté |
|---|---|
| `/bing-ads` | [comparatif] Agence Microsoft Ads classique vs Blinked |
| `/google-ads` | — |
| `/chatgpt-ads` | Un context hint décrit une situation, pas un mot; Les premiers chiffres publiés, et pourquoi ils ne font pas une norme; Où placer ChatGPT Ads dans un mix Search, Social et programmatique; Pour qui c'est oui, pour qui c'est non; Formulaire de pré-qualification du hero et du CTA |
| `/e-commerce` | [comparatif] Agence Google Ads e-commerce classique vs Blinked |
| `/leadgen` | Quatre étapes pour piloter Google Ads sur la qualité des leads; [comparatif] Coût par lead ou coût par lead qualifié : l'indicateur piloté change les résultats |
| `/reduire-son-cpa` | Définir votre CPA cible avant d'optimiser; Enchères automatiques et IA : ce qui fait vraiment baisser le CPA; [comparatif] Méthode classique vs méthode Blinked pour baisser le CPA |
| `/strategie-social-ads` | [comparatif] Cadrer avant de diffuser |
| `/agence-meta-ads` | [comparatif] Agence Meta Ads classique vs Blinked |
| `/agence-tiktok-ads` | [comparatif] Agence TikTok Ads classique vs Blinked |
| `/agence-linkedin-ads` | Notre méthode LinkedIn Ads B2B — de l'audit à la performance; [comparatif] Agence LinkedIn Ads classique vs Blinked |
| `/agence-pinterest-ads` | [comparatif] Agence Pinterest Ads classique vs Blinked |
| `/dv360` | [comparatif] Agence DV360 classique vs Blinked |
| `/amazon-dsp` | Les formats que nous activons via le DSP Amazon; [comparatif] Agence Amazon généraliste vs Blinked |
| `/display-video` | [comparatif] Agence display classique vs Blinked |
| `/ctv-dooh` | [comparatif] Agence CTV/DOOH classique vs Blinked |
| `/retargeting` | [comparatif] Retargeting classique vs Blinked |

## Contenu Netlify non intégré (pas de composant équivalent)

- Tableau comparatif « Agence classique vs Blinked ».
- Schéma des canaux (Search Microsoft / Google / Programmatique) et la vidéo « à intégrer ».
- Cartes de preuves « +XX % » et citations « à compléter » (placeholders), badges partenaires.
- Section « Notre accompagnement » (étapes J1–J10…) présente sur certaines pages (DV360).

## Points à faire valider par le client

- Placeholders du contenu Netlify (« XX % », « QA gate », visuels / vidéos à intégrer).
- Bing : « Quatre piliers » annoncés pour 3 arguments.
- Les pages sont en **brouillon** : à publier quand le contenu est validé, puis rediriger
  (301) les anciennes URL `/services/...`.

## Méga-menu « Nos services » (7/12/2026)

- Le composant **Nav** a un slot **« Mega menu »** dans son menu déroulant (`.navbar9_dropdown`).
  Il est vide par défaut : le méga-menu se **copie-colle sur chaque page** (modèle sur la Home).
- Contenu du slot : `.mega_inner > .mega_services > liste CMS Services` (liste `.mega_cols`,
  item `.mega_col`). Chaque colonne : lien vers la fiche Services, icône (`Icone`), libellé
  (`Thème du service`), puis une **liste imbriquée** sur le champ multi-référence
  **« Sous-services (méga-menu) »** du service (liste `.mega_sublinks`, liens `.mega_sublink`).
- Ordre des colonnes : tri par `Sous-titre menu` (Moteurs de recherche → Réseaux sociaux →
  Vidéo, TV & écrans) ; l'offre 360 est exclue (`Thème du service` ≠ 360).
  Ordre des sous-services : celui du champ multi-référence (glisser-déposer dans le CMS).
- Le champ `benefices-titre` de Services a été supprimé pour créer le multi-référence
  (sauvegarde : `backups/cms-backup-2026-12-07-services-champ-benefices-titre.json`). Depuis le
  nettoyage du 7/12 (24 champs de la refonte supprimés), la collection est à 37 champs.
- Ajouter un sous-service au menu : créer la fiche, puis l'ajouter au champ « Sous-services
  (méga-menu) » du service parent.

## FAQ des sous-services (7/12/2026)

- Une question = une fiche de la collection 🔒 FAQs, avec « Sous-service » (référence vers la
  fiche) et « Ordre » (1 = en premier). Ajouter une question : créer la fiche FAQ et remplir ces
  deux champs, rien à toucher sur la fiche sous-service.
- Le titre et la phrase de la section sont sur la fiche sous-service (groupe « 3. FAQ »).
- Le champ « Contenu » ne contient plus le composant « Sous-service - FAQ » (sauvegarde avant
  migration : `backups/cms-backup-2026-12-07-sous-services-avant-faq.json`).
