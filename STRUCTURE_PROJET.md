# Étape 4 : Structure du Projet

Ce document décrit l'arborescence complète des fichiers et dossiers pour le projet, conçue pour être modulaire, scalable et facile à maintenir.

## Arborescence Complète

```
/
|-- .env.local            # Variables d'environnement (clés Firebase, etc.) - NON VERSIONNÉ
|-- .eslintrc.cjs         # Configuration du linter ESLint
|-- .gitignore            # Fichiers et dossiers ignorés par Git
|-- index.html            # Point d'entrée HTML de l'application Vite
|-- package.json          # Dépendances, scripts et métadonnées du projet
|-- postcss.config.js     # Configuration de PostCSS (requise par Tailwind CSS)
|-- tailwind.config.js    # Fichier de configuration de Tailwind CSS
|-- tsconfig.json         # Fichier de configuration de TypeScript
|-- vite.config.ts        # Fichier de configuration de Vite
|-- README.md             # Documentation principale du projet
|
|-- public/               # Fichiers statiques accessibles publiquement
|   |-- favicon.ico       # Icône du site
|
|-- src/                  # Cœur du code source de l'application
|   |
|   |-- assets/           # Ressources statiques (images, polices) importées dans le code
|   |
|   |-- components/       # Composants React réutilisables
|   |   |-- common/       # Composants UI génériques (Button, Input, Card, Modal)
|   |   |-- layout/       # Composants de structure (Header, Footer, Sidebar, PageWrapper)
|   |   |-- cv/           # Composants spécifiques à l'éditeur de CV (CvForm, CvPreview)
|   |
|   |-- config/           # Fichiers de configuration de l'application
|   |   |-- firebase.ts   # Initialisation et configuration de Firebase SDK
|   |   |-- i18n.ts       # Configuration de l'internationalisation (i18next)
|   |
|   |-- constants/        # Constantes utilisées à travers l'application
|   |   |-- routes.ts     # Définition des chemins des routes
|   |   |-- templates.ts  # Configuration des différents modèles de CV
|   |
|   |-- hooks/            # Hooks React personnalisés pour la logique réutilisable
|   |   |-- useAuth.ts    # Gère l'état et les actions d'authentification de l'utilisateur
|   |   |-- useCvStore.ts # Interagit avec le store Zustand pour les données du CV
|   |
|   |-- locales/          # Fichiers de traduction pour i18n
|   |   |-- en.json       # Traductions anglaises
|   |   |-- fr.json       # Traductions françaises
|   |
|   |-- pages/            # Composants de haut niveau, représentant une page complète
|   |   |-- HomePage.tsx
|   |   |-- EditorPage.tsx
|   |   |-- LoginPage.tsx
|   |   |-- DashboardPage.tsx
|   |   |-- NotFoundPage.tsx
|   |
|   |-- services/         # Couche d'abstraction pour la communication avec les services externes
|   |   |-- authService.ts    # Logique d'authentification (login, logout, register) avec Firebase Auth
|   |   |-- cvService.ts      # Opérations CRUD (Create, Read, Update, Delete) pour les CV sur Firestore
|   |   |-- storageService.ts # Logique d'upload/download de fichiers avec Firebase Storage
|   |
|   |-- store/            # Définition des stores Zustand pour la gestion de l'état global
|   |   |-- authStore.ts    # État lié à l'utilisateur (authentifié ou non)
|   |   |-- cvStore.ts      # État du CV en cours d'édition
|   |
|   |-- templates/        # Composants React représentant chaque modèle de CV
|   |   |-- Modern.tsx
|   |   |-- Professional.tsx
|   |   |-- Minimalist.tsx
|   |   |-- Creative.tsx
|   |   |-- Student.tsx
|   |   |-- Tech.tsx
|   |   |-- Classic.tsx
|   |
|   |-- types/            # Définitions des types et interfaces TypeScript
|   |   |-- cv.d.ts       # Types liés à la structure d'un CV
|   |   |-- user.d.ts     # Types liés à l'utilisateur
|   |
|   |-- utils/            # Fonctions utilitaires pures et génériques
|   |   |-- pdfGenerator.ts # Logique pour générer le PDF à partir du HTML
|   |
|   |-- App.tsx             # Composant racine qui gère le routage principal
|   |-- main.tsx            # Point d'entrée de l'application React, où l'app est rendue dans le DOM
|   |-- index.css           # Fichier CSS global pour les styles de base et les directives Tailwind
|
```

## Responsabilités des Modules Clés

*   **`main.tsx`** : Initialise l'application React et la "monte" dans le `index.html`. C'est ici que les providers (thème, i18n) sont configurés.

*   **`App.tsx`** : Gère la structure de haut niveau de l'application, y compris le routage principal qui affiche les différentes `pages`.

*   **`pages/`** : Chaque fichier correspond à une URL. Une page assemble plusieurs `components` pour construire une vue complète.

*   **`components/`** : Contient des briques d'UI réutilisables. La distinction `common`, `layout`, et `cv` permet de garder une organisation claire.

*   **`services/`** : Le cerveau de l'application. Toute la communication avec Firebase (Firestore, Auth, Storage) est isolée ici. Les composants n'interagissent jamais directement avec Firebase, ils passent par ces services. Cela rend le code plus facile à tester et à maintenir.

*   **`store/`** : Gère l'état global partagé entre les composants. Par exemple, les informations de l'utilisateur connecté ou les données du CV en cours d'édition sont stockées ici.

*   **`hooks/`** : Contiennent de la logique de composant réutilisable (ex: `useAuth` qui vérifie si un utilisateur est connecté et retourne son profil).

*   **`templates/`** : Ce dossier est crucial pour la modularité des CV. Chaque fichier est un composant React qui prend les données du CV en entrée et les affiche selon sa propre mise en page. Ajouter un nouveau modèle se résume à créer un nouveau composant dans ce dossier.
