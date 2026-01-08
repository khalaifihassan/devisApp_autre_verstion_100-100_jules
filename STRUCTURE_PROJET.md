# ÉTAPE 4 – STRUCTURE DU PROJET

Voici l'arborescence complète et détaillée du projet. Cette structure est conçue pour être modulaire, scalable et facile à maintenir.

```
cv-clone/
├── .env.local                # Variables d'environnement (clés Firebase, etc.)
├── .eslintrc.cjs             # Configuration ESLint pour la qualité du code
├── .gitignore                # Fichiers et dossiers à ignorer par Git
├── index.html                # Point d'entrée HTML de l'application
├── package.json              # Dépendances et scripts du projet
├── postcss.config.js         # Configuration de PostCSS (pour Tailwind CSS)
├── tailwind.config.js        # Configuration de Tailwind CSS
├── tsconfig.json             # Configuration de TypeScript
├── vite.config.ts            # Configuration de Vite
└── src/
    ├── assets/               # Fichiers statiques (images, icônes, polices)
    ├── components/           # Composants React réutilisables
    │   ├── ui/               # Petits composants d'interface (Button, Input, Card...)
    │   ├── layout/           # Composants de structure (Header, Footer, Sidebar...)
    │   └── common/           # Composants plus complexes partagés (ex: UserProfile)
    ├── config/               # Fichiers de configuration de l'application
    │   └── firebase.ts       # Initialisation et configuration de Firebase
    ├── hooks/                # Hooks React personnalisés (ex: useAuth, useCvData)
    ├── i18n/                 # Configuration de l'internationalisation (i18next)
    │   ├── locales/
    │   │   ├── en.json       # Traductions anglaises
    │   │   └── fr.json       # Traductions françaises
    │   └── index.ts          # Fichier de configuration i18next
    ├── pages/                # Composants correspondant aux routes de l'application
    │   ├── Auth/             # Pages d'authentification (Login, Register)
    │   ├── Dashboard/        # Tableau de bord de l'utilisateur
    │   ├── Editor/           # Page de création/édition de CV
    │   └── Home/             # Page d'accueil
    ├── services/             # Logique métier et communication avec les APIs
    │   ├── authService.ts    # Fonctions liées à l'authentification (login, logout...)
    │   ├── cvService.ts      # Fonctions CRUD pour les CV (Firestore)
    │   └── storageService.ts # Fonctions pour l'upload/download de fichiers (Storage)
    ├── store/                # Gestion de l'état global avec Zustand
    │   ├── cvStore.ts        # Store pour l'état du CV en cours d'édition
    │   └── userStore.ts      # Store pour les informations de l'utilisateur connecté
    ├── styles/               # Fichiers CSS globaux
    │   └── global.css        # Styles de base et imports Tailwind
    ├── templates/            # Définition des modèles de CV
    │   ├── Classic/
    │   │   ├── index.tsx     # Composant React du modèle
    │   │   └── preview.png   # Miniature du modèle
    │   ├── Creative/
    │   ├── Minimalist/
    │   ├── Modern/
    │   ├── Professional/
    │   ├── Student/
    │   └── Tech/
    ├── types/                # Définitions des types TypeScript
    │   └── index.ts          # Types globaux (User, CV, Section, etc.)
    ├── utils/                # Fonctions utilitaires génériques
    │   └── pdfGenerator.ts   # Logique d'exportation en PDF
    └── App.tsx               # Composant racine de l'application (routing)
    └── main.tsx              # Point d'entrée de l'application React
```

## Responsabilités des Modules

- **`src/assets`** : Contient toutes les ressources statiques comme les logos, les images d'illustration ou les polices de caractères personnalisées.

- **`src/components`** : Le cœur de notre bibliothèque de composants.
  - **`ui/`** : Composants "atomiques" et réutilisables partout (ex: un bouton stylisé).
  - **`layout/`** : Gère la structure visuelle principale de l'application.
  - **`common/`** : Composants plus spécifiques qui peuvent être utilisés dans plusieurs pages.

- **`src/config`** : Centralise la configuration des services externes. `firebase.ts` exportera les instances des services Firebase (auth, firestore, storage) pour être utilisées dans le reste de l'application.

- **`src/hooks`** : Pour encapsuler et réutiliser de la logique complexe avec état (ex: `useAuth` pour suivre l'état de connexion de l'utilisateur).

- **`src/i18n`** : Gère la traduction de l'application en français et en anglais.

- **`src/pages`** : Chaque sous-dossier représente une "page" ou une "vue" majeure de l'application, accessible via une URL spécifique.

- **`src/services`** : Couche d'abstraction pour toutes les interactions avec le backend (Firebase). C'est ici que se trouveront les appels à Firestore, Auth et Storage. Cela permet de séparer la logique métier de la présentation.

- **`src/store`** : Gère l'état global de l'application. `userStore` contiendra les informations de l'utilisateur authentifié, tandis que `cvStore` gérera en temps réel les données du CV en cours de modification par l'utilisateur.

- **`src/styles`** : Pour les styles globaux qui s'appliquent à toute l'application.

- **`src/templates`** : Chaque sous-dossier représente un modèle de CV. Le `index.tsx` est le composant React qui affiche les données du CV selon la mise en page du modèle.

- **`src/types`** : Pour centraliser toutes les interfaces et types TypeScript, assurant la cohérence des données à travers l'application.

- **`src/utils`** : Fonctions pures et réutilisables qui ne dépendent pas du contexte de l'application (ex: formater une date, ou ici, la logique de génération de PDF).
