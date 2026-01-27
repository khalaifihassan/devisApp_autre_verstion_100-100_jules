# Étape 4 : Structure du Projet

Une architecture modulaire et bien organisée est essentielle pour la maintenabilité et l'évolutivité du projet. Voici l'arborescence que nous allons adopter, inspirée des meilleures pratiques de la communauté React.

```
/
|-- .env.local           # Fichiers pour les variables d'environnement (non versionné)
|-- .eslintrc.cjs        # Configuration des règles de linting pour la qualité du code
|-- .gitignore           # Fichiers et dossiers ignorés par Git
|-- index.html           # Point d'entrée HTML de l'application
|-- package.json         # Dépendances et scripts du projet
|-- postcss.config.js    # Configuration pour PostCSS (utilisé par Tailwind CSS)
|-- tailwind.config.js   # Configuration de Tailwind CSS
|-- tsconfig.json        # Configuration du compilateur TypeScript
|-- vite.config.ts       # Configuration de Vite
|-- README.md            # Documentation générale du projet
|-- ANALYSE.md           # Analyse technique (créé précédemment)
|-- STRUCTURE.md         # Ce fichier
|-- GUIDE_FIREBASE.md    # Guide de configuration de Firebase
|-- GUIDE_LANCEMENT.md   # Instructions de lancement du projet
|
|-- public/              # Fichiers statiques (images, polices, etc.)
|   |-- ...
|
`-- src/                 # Cœur de l'application
    |
    |-- assets/          # Ressources statiques (images, SVGs, etc.)
    |
    |-- components/      # Composants React réutilisables
    |   |-- common/      # Composants génériques (Button, Input, Card, etc.)
    |   |-- layout/      # Composants de structure (Header, Footer, Sidebar, etc.)
    |   `-- cv/          # Composants spécifiques à l'éditeur de CV
    |       |-- CvPreview.tsx
    |       `-- CvForm.tsx
    |
    |-- config/          # Fichiers de configuration de l'application
    |   `-- firebase.ts  # Configuration de l'initialisation de Firebase
    |
    |-- hooks/           # Hooks React personnalisés (ex: useAuth, useCv)
    |
    |-- pages/           # Composants représentant les pages de l'application
    |   |-- HomePage.tsx
    |   |-- EditorPage.tsx
    |   |-- AuthPage.tsx
    |   `-- NotFoundPage.tsx
    |
    |-- services/        # Logique métier et communication avec les APIs (Firebase)
    |   |-- authService.ts
    |   `-- firestoreService.ts
    |
    |-- store/           # Gestion de l'état global avec Zustand
    |   `-- cvStore.ts   # Store pour l'état du CV en cours d'édition
    |
    |-- styles/          # Fichiers CSS globaux
    |   `-- index.css    # Fichier principal importé dans main.tsx
    |
    |-- templates/       # Logique et styles des différents modèles de CV
    |   |-- Moderne.tsx
    |   |-- Professionnel.tsx
    |   `-- ... (autres modèles)
    |
    |-- types/           # Définitions de types et interfaces TypeScript
    |   `-- index.ts     # Types globaux (User, CvData, etc.)
    |
    |-- utils/           # Fonctions utilitaires diverses
    |   `-- pdfGenerator.ts
    |
    |-- App.tsx          # Composant racine de l'application
    `-- main.tsx         # Point d'entrée de l'application React
```

## Responsabilités des Modules

-   **`src/components`** : Contient tous les composants React. La subdivision en `common`, `layout` et `cv` permet de séparer clairement les composants génériques, ceux liés à la structure de la page, et ceux purement fonctionnels à l'éditeur.
-   **`src/pages`** : Chaque fichier correspond à une route de l'application (ex: `/`, `/editor`, `/login`). Ces composants assemblent les `components` pour construire une vue complète.
-   **`src/services`** : Découple la logique métier de la vue. C'est ici que se trouveront toutes les interactions avec Firebase (authentification, lecture/écriture dans Firestore). Cela rend le code plus testable et plus facile à maintenir.
-   **`src/store`** : Centralise l'état global de l'application. Avec Zustand, nous créerons des "stores" modulaires pour gérer l'état du CV, l'état de l'utilisateur, etc.
-   **`src/hooks`** : Pour encapsuler et réutiliser de la logique complexe avec état (ex: `useAuth` qui pourrait retourner l'état de connexion de l'utilisateur et des fonctions `login`/`logout`).
-   **`src/templates`** : Isole complètement la logique de rendu de chaque modèle de CV. Cela rend l'ajout de nouveaux modèles très simple : il suffit de créer un nouveau composant dans ce dossier.
-   **`src/config`** : Centralise les configurations externes, comme l'initialisation de Firebase, pour ne pas les mélanger avec le reste du code.
