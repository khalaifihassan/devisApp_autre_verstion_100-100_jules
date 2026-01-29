# Structure du Projet CV Builder Clone

Cette structure est conçue pour être modulaire, scalable et facile à maintenir. Elle sépare clairement les responsabilités (SoC - Separation of Concerns) et suit les meilleures pratiques de l'écosystème React.

## Arborescence Complète

```
cv-builder-clone/
├── .vscode/                 # Paramètres de l'éditeur (VSCode)
├── node_modules/            # Dépendances du projet
├── public/                  # Fichiers statiques (images, polices, favicon)
│   └── favicon.ico
├── src/                     # Cœur de l'application
│   ├── assets/              # Ressources statiques (images, fonts, etc.)
│   ├── components/          # Composants React réutilisables
│   │   ├── common/          # Composants génériques (Button, Input, Card...)
│   │   ├── layout/          # Composants de structure (Header, Footer, Sidebar...)
│   │   └── core/            # Composants métier spécifiques (CvPreview, EditorForm...)
│   ├── config/              # Fichiers de configuration (Firebase, i18n...)
│   │   ├── firebase.ts
│   │   └── i18n.ts
│   ├── constants/           # Constantes globales (clés, routes...)
│   │   └── index.ts
│   ├── hooks/               # Hooks React personnalisés
│   │   └── useAuth.ts
│   ├── lib/                 # Fonctions utilitaires
│   │   └── pdfGenerator.ts
│   ├── pages/               # Composants correspondant aux routes de l'application
│   │   ├── HomePage.tsx
│   │   ├── EditorPage.tsx
│   │   ├── AuthPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── services/            # Logique métier (communication avec Firebase)
│   │   ├── authService.ts
│   │   └── firestoreService.ts
│   ├── store/               # Gestion d'état global (Zustand)
│   │   └── useCvStore.ts
│   ├── styles/              # Fichiers de style globaux
│   │   └── index.css        # Point d'entrée pour Tailwind CSS
│   ├── templates/           # Définitions et composants des modèles de CV
│   │   ├── Moderne/
│   │   │   ├── ModerneTemplate.tsx
│   │   │   └── preview.png
│   │   ├── Professionnel/
│   │   └── ... (autres modèles)
│   ├── types/               # Définitions de types TypeScript
│   │   └── index.ts
│   ├── App.tsx              # Composant racine de l'application
│   ├── main.tsx             # Point d'entrée de l'application
│   └── vite-env.d.ts        # Types spécifiques à Vite
├── .env.local               # Variables d'environnement (non versionné)
├── .eslintrc.cjs            # Configuration ESLint
├── .gitignore               # Fichiers ignorés par Git
├── index.html               # Fichier HTML principal
├── package.json             # Dépendances et scripts du projet
├── postcss.config.js        # Configuration PostCSS (pour Tailwind)
├── tailwind.config.js       # Configuration Tailwind CSS
├── tsconfig.json            # Configuration TypeScript
└── README.md                # Documentation générale du projet
```

## Responsabilités des Modules Clés

### `src/`
Le répertoire `src` contient tout le code source de notre application.

-   **`assets/`** : Pour les ressources statiques comme les images, les icônes ou les polices qui sont importées directement dans les composants.

-   **`components/`** : Le cœur de notre interface utilisateur.
    -   `common/` : Contient des composants d'interface utilisateur de base, purs et réutilisables partout (ex: `Button.tsx`, `Input.tsx`, `Modal.tsx`). Ils ne contiennent aucune logique métier.
    -   `layout/` : Composants qui définissent la structure visuelle de l'application, comme `Header`, `Footer`, `Sidebar`.
    -   `core/` : Composants plus complexes qui ont une responsabilité métier claire (ex: le formulaire d'édition `EditorForm`, la prévisualisation du CV `CvPreview`).

-   **`config/`** : Centralise la configuration des services externes.
    -   `firebase.ts` : Initialisation de Firebase et exportation des instances des services (db, auth, storage).
    -   `i18n.ts` : Configuration de la bibliothèque d'internationalisation.

-   **`constants/`** : Pour stocker les valeurs qui ne changent pas, comme les noms de routes (`PATHS`), les clés de stockage local (`STORAGE_KEYS`), etc.

-   **`hooks/`** : Pour les hooks React personnalisés qui encapsulent une logique réutilisable (ex: `useAuth()` pour suivre l'état de l'utilisateur, `useDebounce()` pour optimiser les inputs).

-   **`pages/`** : Chaque fichier correspond à une page (ou une route) de l'application. Ces composants assemblent les composants de `layout` et `core` pour construire une vue complète.

-   **`services/`** : Couche d'abstraction pour la communication avec les services externes, principalement Firebase.
    -   `authService.ts` : Fonctions pour l'inscription, la connexion, la déconnexion.
    -   `firestoreService.ts` : Fonctions CRUD (Create, Read, Update, Delete) pour gérer les CVs dans Firestore.
    -   Cette couche permet de découpler notre application de Firebase. Si on voulait changer de backend, on n'aurait qu'à modifier ce dossier.

-   **`store/`** : Gestion de l'état global avec Zustand.
    -   `useCvStore.ts` : Un "slice" du store qui gère toutes les données liées au CV en cours d'édition (contenu, style, modèle sélectionné).

-   **`styles/`** : Contient le fichier CSS principal où les directives de Tailwind CSS sont injectées.

-   **`templates/`** : L'un des dossiers les plus importants. Chaque sous-dossier représente un modèle de CV.
    -   `ModerneTemplate.tsx` : Le composant React qui prend les données du CV en props et les affiche selon le style "Moderne".
    -   `preview.png` : Une image d'aperçu du modèle, utilisée dans le sélecteur de modèles.
    -   Cette structure rend l'ajout de nouveaux modèles très simple : il suffit de créer un nouveau dossier.

-   **`types/`** : Pour centraliser toutes les interfaces et types TypeScript de l'application (ex: `type User`, `interface CVData`).

### Fichiers à la racine

-   **`.env.local`** : Fichier **crucial** et **non versionné** pour stocker les clés d'API Firebase et autres secrets.
-   **`tailwind.config.js`** et **`postcss.config.js`** : Fichiers de configuration pour Tailwind CSS. C'est ici que l'on pourra personnaliser le design system (couleurs, polices, espacements).
-   **`main.tsx`** : Le point d'entrée de l'application. Il initialise React, le routeur, et le provider de contexte (si nécessaire).
-   **`App.tsx`** : Le composant racine où le routing principal est défini.
