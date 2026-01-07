# ÉTAPE 4 – STRUCTURE DU PROJET

Ce document décrit l'arborescence du projet et la responsabilité de chaque dossier et module clé. L'architecture est conçue pour être modulaire, scalable et maintenable.

## Arborescence Complète

```
cv-clone/
├── .git/
├── node_modules/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   └── images/
│   ├── components/
│   │   ├── common/
│   │   ├── cv/
│   │   └── layout/
│   ├── config/
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   ├── services/
│   ├── store/
│   ├── styles/
│   │   └── index.css
│   ├── types/
│   └── utils/
│   └── main.tsx
├── .gitignore
├── ANALYSE.md
├── eslint.config.js
├── index.html
├── LICENSE
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
├── tsconfig.json
...
```

## Responsabilités des Modules

### Dossier `public/`

Contient les ressources statiques qui ne sont pas traitées par le processus de build de Vite. C'est l'endroit idéal pour le `favicon`, les icônes ou les images qui doivent être accessibles directement par une URL.

### Dossier `src/`

C'est le cœur de l'application, contenant tout le code source.

*   **`src/assets/`** : Pour les ressources statiques qui sont importées dans le code (images, polices, etc.). Elles seront traitées et optimisées par Vite lors du build.
    *   `fonts/` : Fichiers de polices personnalisées.
    *   `images/` : Images, icônes et logos utilisés dans l'application.

*   **`src/components/`** : Contient tous les composants React.
    *   `common/` : Composants génériques et réutilisables à travers toute l'application (ex: `Button.tsx`, `Input.tsx`, `Modal.tsx`).
    *   `cv/` : Composants spécifiques à la fonctionnalité de création et d'édition de CV (ex: `CvEditor.tsx`, `CvPreview.tsx`, `Section.tsx`).
    *   `layout/` : Composants responsables de la mise en page globale (ex: `Navbar.tsx`, `Footer.tsx`, `Sidebar.tsx`).

*   **`src/config/`** : Fichiers de configuration de l'application (ex: initialisation de Firebase, configuration d'i18n).

*   **`src/hooks/`** : Pour les hooks React personnalisés qui encapsulent une logique réutilisable (ex: `useAuth.ts`, `useCvData.ts`).

*   **`src/lib/`** : Pour les intégrations de bibliothèques tierces ou des instances de clients (ex: client `axios`, configuration `jspdf`).

*   **`src/pages/`** : Chaque fichier dans ce dossier correspond à une page (ou une route) de l'application (ex: `HomePage.tsx`, `EditorPage.tsx`, `LoginPage.tsx`).

*   **`src/services/`** : Contient la logique métier et la communication avec les APIs externes, notamment Firebase.
    *   Exemples : `authService.ts` (connexion, inscription), `firestoreService.ts` (CRUD pour les CVs), `storageService.ts` (upload de fichiers).

*   **`src/store/`** : Pour la gestion de l'état global avec Zustand. Chaque "slice" de l'état aura son propre fichier (ex: `userStore.ts`, `cvStore.ts`).

*   **`src/styles/`** : Fichiers CSS globaux.
    *   `index.css` : Le point d'entrée principal pour le CSS, où les directives de Tailwind CSS sont importées.

*   **`src/types/`** : Contient toutes les définitions de types et d'interfaces TypeScript utilisées dans le projet (ex: `cv.ts`, `user.ts`).

*   **`src/utils/`** : Fonctions utilitaires pures et génériques qui peuvent être utilisées n'importe où dans l'application (ex: `formatDate.ts`, `validators.ts`).

*   **`src/main.tsx`** : Le point d'entrée de l'application React. C'est ici que l'application est rendue dans le DOM.

### Fichiers à la Racine

*   **`tailwind.config.js`**, **`postcss.config.js`** : Fichiers de configuration pour Tailwind CSS.
*   **`vite.config.ts`** : Fichier de configuration pour Vite.
*   **`tsconfig.json`** : Fichier de configuration pour TypeScript.
*   **`.eslintrc.config.js`** : Fichier de configuration pour ESLint.
*   **`package.json`** : Définit les scripts du projet et gère les dépendances.
