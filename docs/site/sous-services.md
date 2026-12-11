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
| 1 | **Sous-service - Hero** (`047a5c13…`) | H1, intro, CTA, carte chiffres du hero | Note, Titre (H1), Texte, boutons (texte + lien), carte (label, chiffre, unité, texte, 3 infos). Contient Logos, courbe et halos (la Nav est posée à part, en tête du template, pour accéder à son slot « Mega menu »). Mobile (≤ 767 px, maquette Figma 2896-3650) : carte masquée, contenu centré, boutons pleine largeur |
| 2 | **Sous-service - Intro** (`ff2627f6…`) | Paragraphe d'intro + bandeau de chiffres | Label, Titre, Texte 1/2, 3 points (numéro + texte), « Afficher les points ». Depuis le 9/12/2026 : 3 chiffres max, plus de titre « En chiffres » ; chiffre en grand, orange d’accent (3rem, 2.5rem mobile) et légende grise dessous, comme les chiffres clés de la home (`_services.scss`). Si le numéro contient du texte (« 4 inventaires », « 5 k€/mois »), `content/sous-service.js` garde le nombre en grand et réduit le reste (`.ss_num_rest`, 0.45em) ; il cible l’attribut `data-ss-num` posé sur les 3 `svc_point_num` du composant |
| 3 | **Sous-service - Problème** (`c0e5e149…`) | « L'opportunité que vous manquez » (cartes 01-0x) ; réutilisé pour les sections de cartes en plus (prérequis, formats, context hints, mix média…) | Label, Titre, Texte, 6 cartes (3, 4, 5 et 6 masquables ; « Afficher la carte 3 » `853a9445…`, vrai par défaut, ajouté le 8/12/2026 pour les sections à 2 cartes). Sur ordinateur (≥ 992px, écran ≥ 700px de haut), le bloc de gauche (label, titre, texte) est sticky à 8rem du haut à côté de la liste (`_services.scss`). Les cartes apparaissent au scroll en cascade (`animations/cards-reveal.js`, comme les cartes du reste du site). Une icône par position de carte (HtmlEmbed `svc_icon`, depuis le 9/12/2026) : cible, loupe, calques, graphique, bouclier, éclair |
| 3 bis | **Sous-service - Comparatif** (`b6024b44…`, 8/12/2026) | Tableau « Agence classique vs Blinked » (3 colonnes) | Label, Titre, Texte ; Colonne classique, Colonne Blinked ; 6 lignes (critère, classique, Blinked), ligne 6 masquable (« Afficher la ligne 6 », faux par défaut). Croix grise côté classique, coche orange côté Blinked, colonne Blinked mise en avant ; depuis le 9/12/2026 (design « carte surélevée ») : tableau sans cadre, colonne critères plus étroite (0.8fr), colonne Blinked en carte bleu marine (#1a2250) qui déborde de 1rem (pseudo-élément), logo blanc 1.15rem souligné d'orange à la place du texte « Chez Blinked » (gardé, transparent), en-tête classique en petites capitales grises ; lignes empilées sur mobile. Styles : `[data-ss-compare]` dans `_sous-service.scss` |
| 3 ter | **Sous-service - Étapes** (`af52d16c…`, 8/12/2026) | « Notre méthode » en étapes numérotées | Label, Titre, Texte ; 5 étapes (titre, texte, tags séparés par « · »), étape 5 masquable (« Étape 5 visible », faux par défaut). Numéros 01-05 ; les tags (`[data-ss-tags]`) sont découpés en pastilles par `content/sous-service.js` ; une dernière carte impaire prend toute la largeur. Styles : `[data-ss-steps]` |
| 4 | **Sous-service - Expertises** (`bd4c7592…`) | « Notre approche » (6 piliers) | Label, Titre, Texte, 6 expertises (image, titre, texte, puces séparées par « · ») ; image `.svc_exp_illu` en haut de carte, masquée si vide (8/12/2026) |
| 5 | **Sous-service - Angle** (`ea7a30d4…`) | « Angle différenciant / mix paid media » | Label, Titre, Texte 1, Texte 2 |
| 6 | **Sous-service - Pourquoi** (`e50c6b75…`) | « Pourquoi Blinked » | Label, Titre, Texte, 5 arguments (titre, sous-titre, texte, image ; 4 et 5 masquables) ; image `.svc_benefit_img` en bas de carte, masquée si vide (8/12/2026) ; même zoom au survol que les illustrations Expertises (9/12/2026) ; une icône différente par argument (5 HtmlEmbed `svc_icon is-large` : courbe, base de données, maquette, audience, coche). Si le sous-titre vaut « Étape 01 » (ex. `/chatgpt-ads`, « Notre méthode »), `content/sous-service.js` met « 01 » dans le rond à la place de l'icône et retire le sous-titre |
| 7 | **Section - Cases slider** | « Preuves » (les cas « +XX % » sont remplacés par les vrais cas clients) | Tagline, Titre, Texte ; Collection List Réalisations recréée dans le slot « Cartes » sur chaque page |
| 8 | **Section FAQ** (copie détachée du composant FAQ, plus le composant « Sous-service - FAQ ») | FAQ | Champs « FAQ / Titre » et « FAQ / Texte » de la fiche ; questions = liste 🔒 FAQs filtrée sur « Sous-service = fiche en cours », triée par « Ordre » (migration du 7/12/2026). Section masquée s'il n'y a aucune question. Accordéon : `components/accordion.js` (`data-accordion`) |
| 9 | **Footer + CTA** | CTA final « Parlons-en » | Title, Text, texte du bouton |

SEO de la page : `title` et `meta description` du HTML Netlify.

Les sections 2 à 6 (et Comparatif / Étapes) sont des composants posés dans le rich text `contenu` de la fiche CMS : leur ordre suit celui de la page Netlify (ex. Comparatif après Expertises, Étapes après Comparatif).

## Correspondances particulières

- **Google Ads** : pas de bandeau de chiffres → points de l'intro masqués.
- **Stratégie Social Ads** : pas de section « problème » (bloc retiré de la page) ; Expertises = « Les 5 piliers », Angle = « Répartir le budget sur tout le funnel », Pourquoi = « Choisir ses réseaux » ; slider avec les textes par défaut.
- **ChatGPT Ads** (structure Netlify différente, correspondance manuelle) : carte du hero et points = chiffres du bandeau (31 marchés, 15 €/jour, 5-10 %, 40 M€) ; Problème = « Agence ou libre-service » (3 cartes) ; Expertises = « Mesurer ChatGPT Ads… » (4) ; Angle = « Ce que ChatGPT Ads permet… » ; Pourquoi = « Notre méthode » (3 étapes) ; bouton « Cadrer mon pilote ».
- **CTV & DOOH** : 6 étapes dans « Pourquoi », 5 affichées.

## Contenu Netlify non intégré (mis à jour le 8/12/2026)

Le 8/12/2026, les sections manquantes ont été ajoutées dans le `contenu` de 15 fiches (sauvegarde :
`backups/cms-backup-2026-12-08-sous-services-avant-sections.json`) : tableau comparatif sur 14 pages
(toutes sauf `/google-ads` et `/chatgpt-ads`), Étapes sur `/leadgen` et `/agence-linkedin-ads`, cartes (Problème) pour les prérequis et
les enchères de `/reduire-son-cpa`, les formats `/amazon-dsp` et les 4 sections de `/chatgpt-ads`.
Ce qui reste hors site :

- **Visuels et placeholders** : schéma des canaux, vidéos « à intégrer », cartes de preuves « +XX % »,
  citations « à compléter », badges partenaires.
- **`/chatgpt-ads`** : maquette d'annonce dans la conversation ; formulaire de pré-qualification du hero
  et du CTA ; le tableau Google Ads / Meta Ads / ChatGPT Ads (4 colonnes) est résumé dans une carte
  « Face à Google Ads et Meta Ads » ; les sections ajoutées suivent l'ordre des composants existants,
  qui diffère de Netlify (plusieurs sections de cartes à la suite).
- **Liens et mises en forme** : les props texte n'acceptent ni lien ni gras. Perdus : le lien Meta Ads
  de la carte « Et sur Meta Ads ? » (`/reduire-son-cpa`), les liens du texte de `/chatgpt-ads`, ceux du
  texte « Pourquoi » de `/leadgen`.
- **Formulaires** Netlify (remplacés par le CTA du footer).
- Section « Notre accompagnement » (étapes J1–J10) de DV360 : non reprise dans ce lot.

## Points à faire valider par le client

- Placeholders du contenu Netlify (« XX % », « QA gate », visuels / vidéos à intégrer).
- Bing : « Quatre piliers » annoncés pour 3 arguments.
- Les pages sont en **brouillon** : à publier quand le contenu est validé, puis rediriger
  (301) les anciennes URL `/services/...`.

## Mots mis en avant dans le H1 (9/12/2026)

Comme le hero des cas d'études (maquette Figma 3109-13058) : 1 à 3 mots du titre en italique
dégradé (Newsreader, `.hero_title-accent`). Champ CMS **« Hero / Titre : mots mis en avant »**
(`hero-titre-mots-mis-en-avant`, groupe « 1. Hero ») → prop « Titre : mots mis en avant » du composant
Sous-service - Hero → attribut `data-title-accent` du H1 → `content/title-accent.js` entoure ces
mots d'un span. Le texte doit figurer tel quel dans le H1 ; vide = pas de mise en avant.
Rempli sur les 16 fiches (sauvegarde : `backups/cms-backup-2026-12-09-sous-services-avant-accent-titre.json`).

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

## Cartes des pages Services (9/12/2026)

La section « Expertises » du template Services ne lit plus la collection 🔒 Expertises Services :
sa liste CMS lit le champ multi-référence `sous-services-mega-menu` de la fiche Service (le même que le
méga-menu), triée par « Ordre ». Chaque carte est un lien vers la fiche sous-service
(`a[data-svc-card-link]`, styles dans `_services.scss`) :

- tuiles sans bordure, 3 par ligne, 2 en tablette, 1 en mobile ; contenu aligné à gauche ;
- pastille flèche en haut à droite, sur la ligne de l'icône, pour montrer que la tuile est cliquable ;
- survol : tuile plus claire, pastille orange, flèche qui sort à droite et revient par la gauche
  (comme les boutons flèche du site), icône agrandie ;
- plus de bouton « Prendre rendez-vous » sous les cartes (retiré le 9/12/2026) ;
- le lien porte aussi la classe Webflow `expertise_card-link` (fond, rayon, padding, texte blanc) :
  sans elle, le `a { color }` du site affichait les titres en noir avant le chargement de main.css
  et dans le Designer. La pastille et l'alignement à gauche viennent de main.css (absents du Designer).

- Icône : champ `icone` (Image) des sous-services, rond orange 48 × 48 en SVG. 10 icônes reprises des
  Expertises Services, 6 dessinées pour l'occasion (Bing, ChatGPT, Leadgen, Stratégie Social Ads,
  Amazon DSP, Retargeting).
- Texte : champ `description-breve` (1 phrase, ~80 caractères).
- Champ `sous-titre-menu` des **Sous-services** supprimé le 2026-12-11 : branché nulle part, rempli sur
  la seule fiche Bing Ads (« Microsoft Advertising »). Sauvegarde :
  `backups/cms-backup-2026-12-11-sous-services-sous-titre-menu.json`. Celui de **Services** reste (ordre des colonnes du méga-menu).
- Titre et intro de la section : champs `expertises-titre-section` / `expertises-description-section`
  de la fiche Service.
- Le champ `expertises` (Expertises Services) des fiches Service n'est plus affiché.
- Sauvegardes : `backups/cms-backup-2026-12-09-sous-services-cartes-services.json`,
  `backups/cms-backup-2026-12-09-services-expertises-textes.json`.

## FAQ des sous-services (7/12/2026)

- Une question = une fiche de la collection 🔒 FAQs, avec « Sous-service » (référence vers la
  fiche) et « Ordre » (1 = en premier). Ajouter une question : créer la fiche FAQ et remplir ces
  deux champs, rien à toucher sur la fiche sous-service.
- Le titre et la phrase de la section sont sur la fiche sous-service (groupe « 3. FAQ »).
- Le champ « Contenu » ne contient plus le composant « Sous-service - FAQ » (sauvegarde avant
  migration : `backups/cms-backup-2026-12-07-sous-services-avant-faq.json`).

## Réécriture des textes (9/12/2026)

Les 16 fiches ont été raccourcies (-20 à -35 %) et nettoyées des tirets « — » (fiches et 50 FAQ).
Sauvegardes : `backups/cms-backup-2026-12-09-sous-services-avant-reecriture.json` et
`backups/cms-backup-2026-12-09-faq-sous-services-avant-reecriture.json`.
Repères de longueur (caractères) : H1 ≤ 75, texte du hero ≤ 200, titres de section ≤ 70,
intros ≤ 220, titres de carte ≤ 50, textes de carte ≤ 170, chiffre du bandeau ≤ 12 et sa légende ≤ 60,
meta title ≤ 62, meta description ≤ 158. Pas de « — » ni de « – » en incise.

## Approche omnicanale (10/12/2026)

17ᵉ fiche Sous-services : « Approche omnicanale », slug `performance-omnicanale`
(`6b1a93b10a194c829b2354d1`), **en brouillon**. Source : page Netlify `/performance-omnicanale/`,
textes raccourcis selon les repères ci-dessus.

- Sections : Intro (3 chiffres : 3 en 1, 5 k€/mois, 24 h) → Problème (3 cartes) → Expertises
  « Nos leviers » (4 cartes : Search, Social, Programmatique, Pilotage ; 5 et 6 masquées) →
  Comparatif « Leviers en silo vs orchestration Blinked » (6 lignes) → Angle « La coordination
  concrète » → Pourquoi « Notre méthode » (5 principes, la méthode Netlify en comptait 6 :
  reporting et attribution regroupés).
- 5 FAQ (`performance-omnicanale-q1…q5`, prêtes à publier).
- Visuels dessinés en SVG (même charte que `image-generator/presets.json`) puis rendus en WebP :
  4 sombres 738 × 528 (`omnicanal-search…`, `-social…`, `-programmatique…`, `-pilotage…`),
  5 clairs 642 × 522 (`omnicanal-signaux…`, `-message…`, `-frequence…`, `-reporting…`,
  `-arbitrage…`), icône ronde `icon-approche-omnicanale.svg`.
- Non repris : section SEO/SEA avec Arkée (lien externe, les props n'acceptent pas de lien),
  vidéo et visuels « à intégrer », cartes de résultats « +XX % » et citations à compléter.
- À faire : choisir le service parent / la place dans le méga-menu (aucun service ne couvre les
  trois leviers ; la fiche Services « 360 » est un brouillon vide), puis passer la fiche en publiée.
- Méga-menu : mise en avant par une **carte sombre** à côté des colonnes (liste CMS en mode items
  sélectionnés), posée sur la Home le 10/12/2026 ; à recopier dans le méga-menu des autres pages.
  Voir `webflow-structure.md` § 1.1 bis.
- Piège API : pour vider une prop texte d'un composant du rich text, envoyer
  `<wf-prop name="…" type="text"></wf-prop>` ; l'attribut `prop-…='[]'` lu dans les autres fiches,
  renvoyé tel quel, est enregistré comme le texte « [] ».
