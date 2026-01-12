# ÉTAPE 4 – STRUCTURE DU PROJET

Voici l'arborescence complète et commentée du projet `cv-clone`. Cette structure est conçue pour être modulaire, scalable et facile à maintenir.

```
/cv-clone
|-- /dist/                      # Dossier de build (généré automatiquement)
|-- /node_modules/              # Dépendances du projet (géré par npm)
|-- /public/                    # Fichiers statiques (images, polices, etc.)
|   |-- /locales/               # Fichiers de traduction (i18n)
|   |   |-- /en/
|   |   |   `-- translation.json`
|   |   `-- /fr/
|   |       `-- translation.json`
|   `-- favicon.ico`
|-- /src/                       # Cœur de l'application
|   |-- /assets/                # Ressources statiques (images, styles globaux)
|   |   `-- styles/
|   |       `-- index.css`       # Styles globaux et imports Tailwind
|   |-- /components/            # Composants React réutilisables
|   |   |-- /common/            # Composants d'UI génériques (Button, Input, Card...)
|   |   |-- /layout/            # Composants de structure (Header, Footer, Sidebar...)
|   |   |-- /cv-templates/      # Composants spécifiques à chaque modèle de CV
|   |   |   |-- /Modern/
|   |   |   |   |-- Modern.tsx
|   |   |   |   `-- index.ts
|   |   |   |-- /Professional/
|   |   |   |-- ... (etc. pour les 7 modèles)
|   |   |`-- /cv-editor/         # Composants pour l'éditeur de CV (Form, Preview...)
|   |-- /config/                # Fichiers de configuration
|   |   `-- firebase.ts`         # Configuration de l'initialisation de Firebase
|   |-- /hooks/                 # Hooks React personnalisés (ex: useAuth, useCv...)
|   |-- /lib/                   # Librairies externes ou utilitaires
|   |   `-- i18n.ts`             # Configuration d'i18next
|   |-- /pages/                 # Composants représentant les pages de l'application
|   |   |-- HomePage.tsx
|   |   |-- EditorPage.tsx
|   |   |-- LoginPage.tsx
|   |   |-- RegisterPage.tsx
|   |   `-- DashboardPage.tsx`
|   |-- /services/              # Logique métier (communication avec Firebase)
|   |   |-- authService.ts      # Fonctions d'authentification (login, logout...)
|   |   `-- cvService.ts`        # Fonctions CRUD pour les CV (create, read, update...)
|   |-- /store/                 # Gestion de l'état global avec Zustand
|   |   |-- cvStore.ts          # State pour le CV en cours d'édition
|   |   `-- userStore.ts`        # State pour l'utilisateur connecté
|   |-- /types/                 # Définitions de types TypeScript
|   |   |-- cv.d.ts
|   |   `-- user.d.ts
|   |-- /utils/                 # Fonctions utilitaires pures
|   |   `-- pdfGenerator.ts`     # Logique pour l'export en PDF
|   |-- App.tsx                 # Composant racine de l'application
|   |-- main.tsx                # Point d'entrée de l'application
|   `-- setupTests.ts`           # Fichier de configuration pour les tests (vitest)
|-- .env.local                  # Variables d'environnement locales (NON VERSIONNÉ)
|-- .eslintrc.cjs               # Configuration ESLint
|-- .gitignore                  # Fichiers ignorés par Git
|-- index.html                  # Fichier HTML principal
|-- package.json                # Dépendances et scripts du projet
|-- postcss.config.js           # Configuration PostCSS (pour Tailwind)
|-- tailwind.config.js          # Configuration Tailwind CSS
|-- tsconfig.json               # Configuration TypeScript
|-- tsconfig.node.json
`-- vitest.config.ts            # Configuration de Vitest
```

## Responsabilités des Modules Clés

-   **/components/cv-templates** : Chaque sous-dossier contiendra un composant React représentant un modèle de CV. C'est ce qui rend l'ajout de nouveaux modèles très facile.
-   **/services** : Toute la logique de communication avec Firebase est isolée ici. Cela permet de séparer la logique métier de la présentation (les composants).
-   **/store** : L'état global est géré par Zustand. `cvStore` contiendra toutes les informations du CV en cours de modification (titre, sections, couleurs, etc.), permettant l'aperçu en temps réel.
-   **/utils/pdfGenerator.ts** : La logique d'export PDF est centralisée ici pour être réutilisable.
-   **/pages** : Chaque fichier correspond à une "vue" ou une "page" de l'application, assemblant différents composants pour construire une interface utilisateur complète.
