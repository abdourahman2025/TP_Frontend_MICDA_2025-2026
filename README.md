
  # 📍 Découverte du Sénégal - Site Web Touristique

Ce projet est un site web vitrine multi-pages présentant les richesses culturelles, les paysages et les destinations emblématiques du Sénégal (Dakar, le Lac Rose, la Casamance)développé avec HTML5,CSS3,JavaScript et le framework Bootstrap 5.

   ## Objectifs du projet
- Mettre en valeur les sites touristiques et la culture du Sénégal (la Téranga).
- Concevoir une interface moderne et 100 % responsive (adaptée aux smartphones, tablettes et ordinateurs) à l'aide de Bootstrap 5.
- Séparer proprement la structure (`HTML`), la mise en forme personnalisée (`CSS`) et les interactions (`JS`).

  ## Fonctionnalités
   Page d'accueil (`index.html`) :Bannière principale, présentation des 3 destinations phares sous forme de cartes colorées et mise en avant des atouts touristiques.

  Page Découvrir & Lieux touristiques (`decouvrir.html ; lieux.html`) ;  :Présentation détaillée des sites incontournables (Île de Gorée, Parc du Djoudj, Delta du Saloum).

  Galerie photos (`galerie.html`) :Aperçu visuel des paysages du pays.

  Page Contact (`contact.html`) :Formulaire interactif avec validation des champs en JavaScript.
 
  Design Responsive (`style.css`) :Interface adaptative compatible avec les écrans d'ordinateurs, tablettes et smartphones.
 
  Interactivité (`script.js`) :Défilement fluide (smooth scroll),gestion dynamique du menu actif et fiches d'informations au clic sur les boutons.

   ## Architecture des fichiers
   'text
/site-sénégal
├── index.html       # Page d'accueil avec bannière héroïque et aperçu
├── decouvrir.html   # Présentation du pays, de sa culture et de ses chiffres clés
├── lieux.html       # Catalogue des lieux touristiques incontournables
├── galerie.html     # Galerie photos en grille responsive
├── contact.html     # Formulaire de contact avec validation dynamique
├── style.css        # Feuille de style personnalisée en complément de Bootstrap
├── script.js        # Script JavaScript pour la gestion du formulaire
├── README.md        # Documentation du projet
└── /images          # Dossier regroupant les images du site
'

  ## Technologies et composants Bootstrap utilisés
- Bootstrap 5.3 (via CDN):
  - Grille responsive : `container`, `row`, `col-6`, `col-md-4`, `col-md-6`, `col-lg-4`.
  - Composants : `nav`, `card`, `badge`, `list-group`, `alert`.
  - Formulaires : `form-label`, `form-control`, `form-select`, `btn`.
  - Utilitaires : `d-flex`, `flex-column`, `rounded-4`, `shadow-sm`, espacements (`py-5`, `mb-3`, `g-4`).
- CSS3 (`style.css`): Arrière-plan de la bannière principale, carte semi-transparente et transitions au survol.
- JavaScript (`script.js`): Interception de l'envoi du formulaire et affichage dynamique d'une alerte Bootstrap de confirmation.

  ## Lancement
Ouvrir le fichier `index.html` dans un navigateur web ou via un serveur local (`localhost`). Une connexion Internet est nécessaire pour charger Bootstrap 5 via son lien CDN.


  ## ©️ Auteur & Licence

© 2026 Découverte du Sénégal. Tous droits réservés.

## Membres du groupe
- Fatou Mbaye

## Encadrant
- Dr Abdourahmane BALDÉ
