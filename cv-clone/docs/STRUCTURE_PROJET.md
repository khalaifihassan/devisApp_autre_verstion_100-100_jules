# ÉTAPE 4 – STRUCTURE DU PROJET

## Arborescence du projet

```
cv-clone/
├── .env.local            # Variables d'environnement (clés Firebase)
├── .gitignore            # Fichiers ignorés par Git
├── index.html            # Point d'entrée HTML
├── package.json          # Dépendances et scripts du projet
├── postcss.config.js     # Configuration de PostCSS (pour Tailwind CSS)
├── tailwind.config.js    # Configuration de Tailwind CSS
├── tsconfig.json         # Configuration de TypeScript
├── vite.config.ts        # Configuration de Vite
├── docs/                 # Documentation du projet
│   ├── ANALYSE_TECHNIQUE.md
│   ├── STRUCTURE_PROJET.md
│   ├── GUIDE_FIREBASE.md
│   └── GUIDE_LANCEMENT.md
└── src/                  # Code source de l'application
    ├── assets/           # Fichiers statiques (images, polices)
    ├── components/       # Composants React réutilisables
    │   ├── ui/           # Composants d'interface de base (boutons, inputs)
    │   ├── layout/       # Composants de mise en page (header, footer)
    │   └── core/         # Composants métiers (éditeur de CV, etc.)
    ├── config/           # Fichiers de configuration
    │   └── firebase.ts   # Configuration de l'initialisation de Firebase
    ├── constants/        # Constantes de l'application
    │   └── index.ts
    ├── hooks/            # Hooks React personnalisés
    │   └── useAuth.ts    # Hook pour gérer l'authentification
    ├── lib/              # Fonctions utilitaires
    │   └── utils.ts
    ├── pages/            # Pages principales de l'application
    │   ├── AuthPage.tsx
    │   ├── EditorPage.tsx
    │   └── HomePage.tsx
    ├── services/         # Logique métier (communication avec Firebase)
    │   ├── authService.ts
    │   ├── cvService.ts
    │   └── storageService.ts
    ├── store/            # Gestion de l'état global (Zustand)
    │   └── cvStore.ts
    ├── styles/           # Fichiers de style globaux
    │   └── index.css
    ├── types/            # Définitions de types TypeScript
    │   └── index.ts
    ├── App.tsx             # Composant racine de l'application
    └── main.tsx            # Point d'entrée de l'application React
```

## Responsabilités des modules

*   **`docs/`**: Contient toute la documentation du projet, y compris l'analyse technique, la structure du projet, le guide de connexion à Firebase et le guide de lancement local.
*   **`src/assets/`**: Stocke les ressources statiques comme les images (logos, icônes) et les polices de caractères.
*   **`src/components/`**: Le cœur de l'interface utilisateur. Il est divisé en sous-dossiers pour une meilleure organisation :
    *   `ui/` : Petits composants génériques (Button, Input, Card, etc.).
    *   `layout/` : Composants structuraux comme `Navbar`, `Footer`, `Sidebar`.
    *   `core/` : Composants plus complexes et spécifiques au domaine, comme l'éditeur de CV, la prévisualisation, etc.
*   **`src/config/`**: Centralise la configuration des services externes. `firebase.ts` initialise et exporte les instances des services Firebase (Auth, Firestore, Storage).
*   **`src/constants/`**: Fichiers où sont définies les constantes utilisées dans l'application (par exemple, les noms de collections Firestore, les clés de stockage local, etc.).
*   **`src/hooks/`**: Contient les hooks React personnalisés qui encapsulent une logique réutilisable (ex: `useAuth` pour suivre l'état de l'utilisateur).
*   **`src/lib/`**: Fonctions utilitaires génériques qui ne sont pas des composants React (ex: formatage de dates, calculs divers).
*   **`src/pages/`**: Chaque fichier correspond à une "page" ou une "vue" de l'application (ex: `HomePage`, `LoginPage`, `EditorPage`).
*   **`src/services/`**: Couche d'abstraction pour les interactions avec le backend (Firebase). La logique de récupération, de sauvegarde et de suppression des données se trouve ici.
*   **`src/store/`**: Gère l'état global de l'application avec Zustand. On y trouvera par exemple l'état du CV en cours d'édition.
*   **`src/styles/`**: Fichiers CSS globaux, y compris les directives de base de Tailwind CSS.
*   **`src/types/`**: Contient les interfaces et types TypeScript partagés dans toute l'application (ex: `User`, `CV`).
*   **`App.tsx`**: Composant principal qui gère le routage entre les différentes pages.
*   **`main.tsx`**: Fichier qui fait le rendu du composant `App` dans le DOM.
