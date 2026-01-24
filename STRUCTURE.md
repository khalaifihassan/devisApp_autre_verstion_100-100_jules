# Étape 4 : Structure du Projet `cv-builder-clone`

Une architecture modulaire et bien définie est essentielle pour la maintenabilité et l'évolutivité du projet. Voici la structure de dossiers et de fichiers proposée.

## Arborescence Complète

```
cv-builder-clone/
├── .env.local              # Fichier pour les variables d'environnement (non versionné)
├── .eslintrc.cjs           # Configuration d'ESLint
├── .gitignore              # Fichiers et dossiers ignorés par Git
├── index.html              # Point d'entrée HTML de l'application
├── package.json            # Dépendances et scripts du projet
├── postcss.config.js       # Configuration de PostCSS (pour Tailwind CSS)
├── tailwind.config.js      # Configuration de Tailwind CSS
├── tsconfig.json           # Configuration de TypeScript
├── tsconfig.node.json      # Configuration de TypeScript pour Node.js
├── vite.config.ts          # Configuration de Vite
├── README.md               # Documentation générale du projet
├── ANALYSE.md              # Analyse technique
├── STRUCTURE.md            # Ce fichier
├── GUIDE_FIREBASE.md       # Guide de configuration Firebase
├── GUIDE_LANCEMENT.md      # Guide de lancement local
└── src/
    ├── assets/             # Fichiers statiques (images, polices)
    │   └── fonts/
    │   └── images/
    ├── components/         # Composants React réutilisables
    │   ├── common/         # Composants génériques (Button, Input, Modal)
    │   ├── layout/         # Composants de structure (Header, Footer, Sidebar)
    │   └── core/           # Composants métier (Editor, Preview, TemplateSelector)
    ├── config/             # Fichiers de configuration de l'application
    │   └── firebase.ts     # Initialisation et configuration de Firebase
    │   └── i18n.ts         # Configuration de l'internationalisation
    ├── constants/          # Constantes globales (clés, routes)
    │   └── index.ts
    ├── hooks/              # Hooks React personnalisés
    │   └── useAuth.ts      # Hook pour gérer l'état de l'authentification
    ├── lib/                # Fonctions utilitaires
    │   └── pdfGenerator.ts # Logique pour l'export PDF
    ├── pages/              # Composants correspondant aux routes de l'application
    │   ├── HomePage.tsx
    │   ├── EditorPage.tsx
    │   ├── AuthPage.tsx
    │   └── DashboardPage.tsx
    ├── services/           # Logique métier, communication avec les API (Firebase)
    │   ├── authService.ts  # Fonctions d'authentification (login, logout, signup)
    │   └── firestoreService.ts # Fonctions CRUD pour les CV dans Firestore
    ├── store/              # Gestion de l'état global avec Zustand
    │   └── cvStore.ts      # Store pour l'état du CV en cours d'édition
    ├── styles/             # Fichiers de style globaux
    │   └── index.css       # Fichier principal pour les directives Tailwind
    ├── templates/          # Définitions et composants des modèles de CV
    │   ├── common/         # Éléments communs aux templates (Header, Section)
    │   ├── Moderne/
    │   │   ├── index.tsx   # Composant principal du template
    │   │   └── data.ts     # Structure de données par défaut pour ce template
    │   ├── Professionnel/
    │   └── ...             # Autres modèles
    ├── types/              # Définitions de types TypeScript
    │   └── index.ts        # Types globaux (CV, User, Section)
    ├── App.tsx             # Composant racine de l'application
    └── main.tsx            # Point d'entrée de l'application React
```

## Responsabilités des Modules Clés

- **`src/components/`** : Contient tous les composants React.
  - `common/` : Composants d'UI de base, agnostiques de la logique métier (ex: un bouton stylé). Ils pourraient être remplacés par une librairie comme Shadcn/UI ou Radix.
  - `layout/` : Composants qui organisent la structure visuelle des pages (ex: la barre de navigation).
  - `core/` : Composants complexes qui encapsulent une fonctionnalité métier majeure (ex: l'éditeur de texte riche).

- **`src/pages/`** : Chaque fichier correspond à une "page" de l'application, assemblant différents composants pour former une vue complète.

- **`src/services/`** : Le "cerveau" de l'application. Toute interaction avec le backend (Firebase) est isolée ici. Les composants n'interagissent jamais directement avec Firebase, ils appellent une fonction de ce dossier. Cela respecte le principe de séparation des préoccupations.

- **`src/store/`** : La "mémoire" de l'application. L'état du CV en cours d'édition (les données, les styles, le template choisi) est centralisé ici avec Zustand. Cela permet à n'importe quel composant d'accéder ou de modifier l'état du CV de manière prédictible.

- **`src/hooks/`** : Pour la logique réutilisable liée à React (ex: `useAuth` qui vérifie si l'utilisateur est connecté et retourne son état).

- **`src/templates/`** : Cœur de la fonctionnalité de modèles. Chaque dossier représente un modèle de CV distinct et contient le composant React qui le rend, ainsi que sa structure de données initiale. Cette modularité permet d'ajouter de nouveaux modèles très facilement.

- **`src/config/`** : Centralise l'initialisation des services externes comme Firebase ou i18next.

- **`src/lib/`** : Fonctions pures et utilitaires qui peuvent être utilisées n'importe où dans l'application (ex: une fonction pour formater une date ou générer le PDF).
