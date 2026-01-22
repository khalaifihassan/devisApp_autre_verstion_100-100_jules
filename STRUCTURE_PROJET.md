# Étape 4 : Structure du Projet

Ce document décrit l'arborescence du projet et la responsabilité de chaque module. Une structure claire est essentielle pour la maintenabilité, la scalabilité et la collaboration.

## Arborescence Complète

```
/
|-- .github/                # Workflows CI/CD
|-- .vscode/                # Paramètres de l'éditeur VSCode
|-- public/                 # Fichiers statiques (favicon, etc.)
|-- src/
|   |-- assets/             # Images, polices, icônes SVG
|   |-- components/
|   |   |-- common/         # Composants réutilisables (Bouton, Input, Card...)
|   |   |-- layout/         # Composants de mise en page (Header, Footer, Sidebar...)
|   |   |-- templates/      # Composants spécifiques à chaque modèle de CV
|   |
|   |-- config/             # Configuration de Firebase
|   |   |-- firebase.ts     # Initialisation de Firebase SDK
|   |
|   |-- constants/          # Constantes globales (clés, routes...)
|   |
|   |-- hooks/              # Hooks React personnalisés (ex: useAuth, useCV...)
|   |
|   |-- lib/                # Configuration de bibliothèques externes (i18n, etc.)
|   |
|   |-- pages/              # Composants principaux de chaque page (HomePage, EditorPage...)
|   |
|   |-- services/           # Logique métier et communication avec Firebase
|   |   |-- authService.ts  # Fonctions d'authentification (login, logout...)
|   |   |-- cvService.ts    # Fonctions de gestion des CV (CRUD)
|   |
|   |-- store/              # Gestion d'état global avec Zustand
|   |   |-- useAppStore.ts  # Store principal de l'application (UI, etc.)
|   |   |-- useUserStore.ts # Store lié à l'utilisateur et son CV
|   |
|   |-- styles/             # Fichiers CSS globaux ou spécifiques si nécessaire
|   |
|   |-- types/              # Définitions de types TypeScript (interfaces)
|   |   |-- cv.ts           # Types liés à la structure d'un CV
|   |   |-- user.ts         # Types liés à l'utilisateur
|   |
|   |-- utils/              # Fonctions utilitaires pures (formatage de date, etc.)
|   |
|   |-- App.tsx             # Composant racine de l'application
|   |-- main.tsx            # Point d'entrée de l'application
|   |-- index.css           # Fichier principal pour les directives Tailwind
|
|-- .env.local              # Variables d'environnement locales (clés Firebase)
|-- .eslintrc.cjs           # Configuration d'ESLint
|-- .gitignore              # Fichiers et dossiers ignorés par Git
|-- tailwind.config.js      # Configuration de Tailwind CSS
|-- postcss.config.js       # Configuration de PostCSS
|-- package.json            # Dépendances et scripts du projet
|-- tsconfig.json           # Configuration de TypeScript
|-- vite.config.ts          # Configuration de Vite
```

## Responsabilités des Modules

### `src/`
Le cœur de l'application.

*   **`assets/`**: Contient tous les fichiers statiques qui sont importés dans l'application, comme les images, les icônes SVG personnalisées, ou les polices.

*   **`components/`**: Le répertoire le plus important pour l'UI.
    *   `common/`: Des composants atomiques et réutilisables à travers toute l'application (ex: `Button.tsx`, `Input.tsx`). Ils ne contiennent aucune logique métier.
    *   `layout/`: Des composants qui définissent la structure visuelle des pages, comme `Header.tsx`, `Footer.tsx`, ou `Sidebar.tsx`.
    *   `templates/`: Chaque modèle de CV (Moderne, Créatif, etc.) aura son propre composant ici. Ces composants prennent les données du CV en props et les affichent.

*   **`config/`**: Centralise la configuration des services externes. `firebase.ts` initialise et exporte les instances des services Firebase (Auth, Firestore, Storage).

*   **`constants/`**: Stocke les valeurs constantes qui ne changent jamais, comme les noms des collections Firestore, les clés de `localStorage` ou les routes de l'application.

*   **`hooks/`**: Contient les hooks React personnalisés pour encapsuler et réutiliser de la logique avec état. Par exemple, `useAuth()` pourrait fournir l'état actuel de l'utilisateur.

*   **`lib/`**: Pour l'initialisation et la configuration de bibliothèques tierces, comme `i18next`.

*   **`pages/`**: Chaque fichier correspond à une page de l'application (une route). Ces composants assemblent les composants de `layout` et `common` pour construire une vue complète.

*   **`services/`**: Sépare la logique métier et la communication avec les APIs externes. C'est ici que se trouveront toutes les requêtes vers Firebase. Par exemple, `cvService.ts` contiendra des fonctions comme `getCV(userId, cvId)`, `saveCV(cvData)`.

*   **`store/`**: Gère l'état global de l'application avec Zustand. On peut avoir plusieurs "stores" (slices) pour séparer les préoccupations (ex: `useUserStore` pour les données de l'utilisateur, `useAppStore` pour l'état de l'interface comme un modal ouvert).

*   **`styles/`**: Bien que Tailwind CSS soit privilégié, ce dossier peut contenir du CSS global si nécessaire.

*   **`types/`**: Centralise toutes les définitions de types et interfaces TypeScript pour assurer la cohérence des données à travers l'application.

*   **`utils/`**: Fonctions pures et génériques qui peuvent être utilisées n'importe où (ex: `formatDate`, `capitalize`).
