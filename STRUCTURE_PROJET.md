# ÉTAPE 4 : Structure du Projet

Une structure de projet bien définie est la clé d'une application maintenable et scalable. Voici l'arborescence complète que nous allons utiliser, pensée pour la clarté, la séparation des préoccupations et l'évolutivité.

## Arborescence Complète du Projet

```
cv-clone/
├── .env.local                # Variables d'environnement (non versionnées)
├── .eslintrc.cjs             # Configuration ESLint
├── .gitignore                # Fichiers ignorés par Git
├── index.html                # Point d'entrée HTML
├── package.json              # Dépendances et scripts du projet
├── postcss.config.js         # Configuration PostCSS (pour Tailwind)
├── README.md                 # Documentation du projet
├── tailwind.config.js        # Configuration de Tailwind CSS
├── tsconfig.json             # Configuration TypeScript
├── tsconfig.node.json        # Configuration TypeScript pour Node
└── vite.config.ts            # Configuration de Vite

# Cœur de l'application
└── src/
    ├── assets/               # Fichiers statiques (images, polices, etc.)
    │   ├── fonts/
    │   └── images/

    ├── components/           # Composants React réutilisables
    │   ├── common/           # Composants génériques (Button, Input, Modal...)
    │   │   ├── Button.tsx
    │   │   └── Input.tsx
    │   ├── layout/           # Composants de structure (Header, Footer, Sidebar...)
    │   │   ├── Header.tsx
    │   │   └── Footer.tsx
    │   └── cv/               # Composants spécifiques à la création de CV
    │       ├── CvForm.tsx
    │       ├── CvPreview.tsx
    │       └── CvSection.tsx

    ├── config/               # Fichiers de configuration de l'application
    │   └── firebase.ts       # Configuration de l'initialisation de Firebase

    ├── constants/            # Constantes globales (clés, routes, etc.)
    │   └── index.ts

    ├── hooks/                # Hooks React personnalisés
    │   ├── useAuth.ts        # Hook pour gérer l'état d'authentification
    │   └── useCvData.ts      # Hook pour gérer les données d'un CV

    ├── i18n/                 # Configuration de l'internationalisation
    │   ├── locales/
    │   │   ├── en.json
    │   │   └── fr.json
    │   └── i18n.ts           # Fichier de configuration i18next

    ├── lib/                  # Librairies externes ou helpers
    │   └── pdfGenerator.ts   # Logique pour la génération de PDF

    ├── pages/                # Composants correspondant aux routes de l'application
    │   ├── AuthPage.tsx
    │   ├── DashboardPage.tsx
    │   ├── EditorPage.tsx
    │   └── HomePage.tsx

    ├── services/             # Logique métier, communication avec les APIs (Firebase)
    │   ├── authService.ts    # Fonctions liées à l'authentification (login, logout...)
    │   ├── cvService.ts      # Fonctions CRUD pour les CV (create, read, update, delete)
    │   └── storageService.ts # Fonctions pour interagir avec Firebase Storage

    ├── store/                # Gestion de l'état global (Zustand)
    │   ├── authStore.ts
    │   └── cvStore.ts

    ├── styles/               # Fichiers de style globaux
    │   └── global.css        # Styles de base, imports Tailwind

    ├── types/                # Définitions de types et interfaces TypeScript
    │   └── index.ts

    ├── utils/                # Fonctions utilitaires pures
    │   ├── formatters.ts
    │   └── validators.ts

    └── App.tsx               # Composant racine de l'application
    └── main.tsx              # Point d'entrée de l'application React
```

## Responsabilités de Chaque Module

- **`src/assets`** : Contient tous les fichiers statiques. Les polices personnalisées pour les CV et les images (logos, icônes) y seront stockées.

- **`src/components`** : Le cœur de notre interface.
    - `common/` : Des composants "bêtes" et hautement réutilisables qui ne dépendent pas du contexte de l'application (ex: un bouton stylisé).
    - `layout/` : Des composants qui définissent la structure visuelle de nos pages (ex: la barre de navigation).
    - `cv/` : Des composants complexes et spécifiques au métier, comme le formulaire d'édition complet ou la zone de prévisualisation du CV.

- **`src/config`** : Centralise la configuration des services externes. `firebase.ts` initialisera la connexion avec les clés d'API.

- **`src/constants`** : Évite les "chaînes de caractères magiques". On y définit les noms des routes, les clés de stockage local, etc.

- **`src/hooks`** : Pour encapsuler et réutiliser de la logique avec état dans nos composants (ex: `useAuth` pour savoir si l'utilisateur est connecté et qui il est).

- **`src/i18n`** : Gère la traduction de l'interface. Les fichiers `json` contiennent les chaînes de caractères pour chaque langue.

- **`src/lib`** : Contient la logique plus complexe qui n'est pas directement liée à un composant, comme l'orchestration de la génération du PDF.

- **`src/pages`** : Chaque fichier correspond à une page (une route) de l'application. Ces composants assemblent les composants de `layout` et `components` pour construire une vue complète.

- **`src/services`** : La couche de communication avec le backend (Firebase). Toute la logique d'appel à Firestore (sauvegarder un CV) ou à Auth (créer un compte) est isolée ici. Cela rend nos composants indépendants de l'implémentation du backend.

- **`src/store`** : Gère l'état global de l'application avec Zustand. Par exemple, `authStore` contiendra les informations de l'utilisateur connecté, accessibles depuis n'importe quel composant.

- **`src/styles`** : Pour les quelques styles globaux nécessaires, comme l'import des directives de Tailwind CSS.

- **`src/types`** : Centralise toutes nos définitions TypeScript. Avoir un fichier `index.ts` clair pour la structure d'un CV, d'un utilisateur, etc., rendra le code beaucoup plus robuste.

- **`src/utils`** : Des petites fonctions pures, sans effet de bord, qui peuvent être utilisées n'importe où (ex: une fonction pour formater une date).

- **`App.tsx`** et **`main.tsx`** : Le point de départ de notre application React, où l'on configure le routing et où l'on injecte l'application dans le DOM.

Cette structure est conçue pour être intuitive et pour accompagner la croissance du projet sans devenir chaotique.