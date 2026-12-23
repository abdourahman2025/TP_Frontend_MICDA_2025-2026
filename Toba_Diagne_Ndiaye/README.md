# Découverte du Sénégal – TP Bootstrap

## Membre

- **Toba Diagne Ndiaye**

## Description du projet

Page web touristique responsive qui présente le Sénégal, réalisée dans le cadre du TP Frontend (Master MICDA 2025-2026).

La page contient :

- une barre de navigation responsive (menu hamburger sur mobile, collée en haut de l'écran, lien actif qui suit la section affichée grâce au Scrollspy) ;
- une bannière avec image de fond et bouton « Explorer maintenant » ;
- trois cartes de lieux touristiques : Dakar, le Lac Rose et la Casamance ;
- une galerie d'images, avec agrandissement dans une fenêtre modale au clic ;
- une section « points forts » (paysages, culture, tourisme durable) ;
- un pied de page avec liens vers les réseaux sociaux.

## Technologies utilisées

- **HTML5** : structure de la page
- **CSS3** : styles personnalisés (`css/style.css`)
- **Bootstrap 5.3.3** (via CDN) :
  - grille responsive (`container`, `row`, `col-*`, points de rupture `md` / `lg`)
  - composants : `navbar`, `collapse`, `card`, `btn`, `modal`, `scrollspy`
  - classes utilitaires : espacements, couleurs, flexbox, ombres
- **JavaScript** : affichage de l'image cliquée dans le modal et fermeture automatique du menu mobile

## Exécuter le projet

1. Cloner le dépôt et se placer sur la branche :
   ```bash
   git clone https://github.com/abdourahman2025/TP_Frontend_MICDA_2025-2026.git
   cd TP_Frontend_MICDA_2025-2026
   git checkout Toba_Diagne_Ndiaye
   ```
2. Ouvrir le fichier `Toba_Diagne_Ndiaye/index.html` dans un navigateur web (double-clic).

> Une connexion Internet est nécessaire : Bootstrap et les images sont chargés en ligne.

Aucune installation n'est requise.

## Structure

```
Toba_Diagne_Ndiaye/
├── index.html      # page principale
├── css/
│   └── style.css   # styles personnalisés
└── README.md
```
