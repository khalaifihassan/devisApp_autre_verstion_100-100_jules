# ÉTAPE 4 – STRUCTURE DU PROJET

Cette section décrit l'arborescence complète du projet et les responsabilités de chaque module. Une structure de projet claire et cohérente est fondamentale pour la maintenabilité et l'évolutivité de l'application.

## Arborescence Complète

```
/
├── .vscode/                 # Configuration de l'éditeur (VSCode)
├── dist/                    # Dossier de build (généré automatiquement)
├── node_modules/            # Dépendances du projet
├── public/                  # Fichiers statiques (images, polices, favicon)
├── src/
│   ├── assets/              # Fichiers spécifiques à l'application (images, icônes)
│   ├── components/
│   │   ├── common/          # Composants réutilisables (Button, Input, Card)
│   │   ├── core/            # Composants principaux de l'application (Header, Footer, Sidebar)
│   │   ├── layout/          # Composants de mise en page (Grid, Container)
│   │   └── ui/              # Petits éléments d'interface (Tooltip, Badge)
│   ├── config/              # Fichiers de configuration (ex: firebase.ts)
│   ├── constants/           # Constantes de l'application (ex: routes.ts)
│   ├── hooks/               # Hooks React personnalisés (ex: useAuth, useLocalStorage)
│   ├── layouts/             # Mises en page globales (ex: AuthLayout, AppLayout)
│   ├── lib/                 # Fonctions utilitaires et helpers (ex: dateUtils.ts)
│   ├── locales/             # Fichiers de traduction (i18n)
│   ├── pages/               # Composants de page (un par route)
│   │   ├── HomePage.tsx
│   │   ├── EditorPage.tsx
│   │   ├── AuthPage.tsx
│   │   └── ...
│   ├── services/            # Logique métier, communication avec les API (ex: firestoreService.ts)
│   ├── store/               # Gestion d'état global (Zustand stores)
│   │   ├── userStore.ts
│   │   └── cvStore.ts
│   ├── styles/              # Styles globaux ou spécifiques (si nécessaire)
│   ├── templates/           # Composants spécifiques aux modèles de CV
│   │   ├── Modern/
│   │   │   ├── ModernTemplate.tsx
│   │   │   └── preview.png
│   │   └── ...
│   ├── types/               # Définitions de types TypeScript (ex: cv.d.ts)
│   ├── App.tsx              # Composant racine de l'application
│   ├── main.tsx             # Point d'entrée de l'application
│   └── index.css            # Fichier CSS principal (avec les directives Tailwind)
├── .env.local               # Variables d'environnement locales (non versionné)
├── .eslintrc.cjs            # Configuration ESLint
├── .gitignore               # Fichiers et dossiers à ignorer par Git
├── index.html               # Fichier HTML principal
├── package.json             # Dépendances et scripts du projet
├── postcss.config.js        # Configuration de PostCSS
├── tailwind.config.js       # Configuration de Tailwind CSS
├── tsconfig.json            # Configuration TypeScript
└── README.md                # Documentation générale du projet
```

## Responsabilités des Modules Clés

*   **`src/components/`**: Contient tous les composants React réutilisables.
    *   `common/`: Composants agnostiques et génériques (ex: un bouton qui peut être utilisé n'importe où).
    *   `core/`: Composants centraux qui définissent l'identité de l'application.
    *   `ui/` : Petits composants d'interface qui ne rentrent pas dans les autres catégories.

*   **`src/pages/`**: Chaque fichier correspond à une page (ou une route) de l'application. Ces composants assemblent les composants de `components/` pour construire une vue complète.

*   **`src/services/`**: Sépare la logique métier et la communication avec les services externes (comme Firebase). Par exemple, `firestoreService.ts` contiendra toutes les fonctions pour lire et écrire dans Firestore. Cela permet de garder les composants "purs" et de centraliser la logique de données.

*   **`src/store/`**: Gère l'état global de l'application avec Zustand. Chaque "slice" de l'état (ex: informations de l'utilisateur, données du CV en cours d'édition) aura son propre fichier.

*   **`src/hooks/`**: Contient les hooks React personnalisés pour encapsuler et réutiliser de la logique complexe avec état (ex: `useAuth` pour suivre l'état de connexion de l'utilisateur).

*   **`src/lib/`**: Fonctions utilitaires pures qui ne dépendent pas de l'état de l'application (ex: formater une date, valider une chaîne de caractères).

*   **`src/config/`**: Centralise la configuration des services externes. `firebase.ts` initialisera la connexion à Firebase.

*   **`src/templates/`**: C'est le cœur du système de modèles de CV. Chaque sous-dossier représentera un modèle de CV et contiendra le composant React qui le rend, ainsi que d'éventuels styles ou images spécifiques.

*   **`src/layouts/`**: Composants responsables de la structure générale de la page (ex: une mise en page avec une barre latérale pour l'éditeur, une autre centrée pour l'authentification).

Cette structure modulaire favorise la séparation des préoccupations (`Separation of Concerns`), rendant le code plus facile à comprendre, à tester et à faire évoluer.
