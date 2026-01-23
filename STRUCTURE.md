# ÉTAPE 4 – STRUCTURE DU PROJET

Une architecture de projet bien définie est cruciale pour la maintenabilité et l'évolutivité de l'application. Voici l'arborescence complète et la responsabilité de chaque module.

```
/
|-- .env.local              # Fichier pour les variables d'environnement locales (non versionné)
|-- .gitignore              # Fichiers et dossiers ignorés par Git
|-- index.html              # Point d'entrée HTML de l'application
|-- package.json            # Dépendances et scripts du projet
|-- tailwind.config.js      # Configuration de Tailwind CSS
|-- postcss.config.js       # Configuration de PostCSS
|-- tsconfig.json           # Configuration globale de TypeScript
|-- vite.config.ts          # Configuration de Vite
|-- README.md               # README principal du projet
|-- ANALYSE.md              # Documentation de l'analyse technique
|-- STRUCTURE.md            # Ce fichier
|-- GUIDE_FIREBASE.md       # Guide de configuration de Firebase
|-- GUIDE_LANCEMENT.md      # Guide de lancement en local
|-- /public/                # Fichiers statiques (images, polices, etc.)
|-- /src/
    |-- main.tsx            # Point d'entrée de l'application React
    |-- index.css           # Fichier CSS global avec les directives Tailwind
    |-- /assets/            # Ressources statiques spécifiques à l'application (images, etc.)
    |-- /components/        # Composants React réutilisables
    |   |-- /ui/            # Petits composants d'interface (Button, Input, Card, etc.)
    |   |-- /form/          # Composants spécifiques aux formulaires
    |   |-- /layout/        # Composants de mise en page (Header, Footer, Sidebar, etc.)
    |-- /hooks/             # Hooks React personnalisés (ex: useAuth, useCv)
    |-- /layouts/           # Mises en page globales de l'application (ex: AppLayout, AuthLayout)
    |-- /lib/               # Fonctions utilitaires et helpers (ex: date formatting, pdf generation)
    |-- /pages/             # Composants représentant les pages de l'application
    |   |-- HomePage.tsx
    |   |-- EditorPage.tsx
    |   |-- AuthPage.tsx
    |   |-- DashboardPage.tsx
    |-- /services/          # Logique métier et communication avec les APIs externes
    |   |-- /firebase/
    |       |-- config.ts       # Configuration et initialisation du client Firebase
    |       |-- auth.ts         # Fonctions liées à l'authentification (login, logout, signup)
    |       |-- firestore.ts    # Fonctions pour interagir avec Firestore (CRUD CVs)
    |       |-- storage.ts      # Fonctions pour interagir avec Firebase Storage
    |-- /store/             # Gestion de l'état global avec Zustand
    |   |-- userStore.ts    # Store pour les informations de l'utilisateur authentifié
    |   |-- cvStore.ts      # Store pour les données du CV en cours d'édition
    |-- /templates/         # Composants représentant les différents modèles de CV
        |-- Moderne.tsx
        |-- Professionnel.tsx
        |-- Minimaliste.tsx
        |-- ...
```

## Responsabilités des Modules

*   **`src/components`**: Contient des composants React "bêtes" et réutilisables. Ils reçoivent des props et affichent une UI, sans contenir de logique métier complexe.
*   **`src/hooks`**: Regroupe les hooks personnalisés qui encapsulent une logique réutilisable (ex: gestion de l'état d'un formulaire, accès aux données utilisateur).
*   **`src/layouts`**: Définit la structure visuelle des pages (ex: une mise en page avec une barre de navigation et un pied de page, une autre pour les pages d'authentification).
*   **`src/lib`**: Fonctions utilitaires pures qui ne sont pas des composants React (ex: `formatDate`, `generatePdf`).
*   **`src/pages`**: Composants "intelligents" qui représentent une route de l'application. Ils assemblent les composants, récupèrent les données via les services et gèrent la logique de la page.
*   **`src/services`**: La couche de communication avec le backend (Firebase). Toute la logique d'appel à Firestore, Auth ou Storage est centralisée ici. Cela permet de découpler notre application de Firebase si nous devions en changer à l'avenir.
*   **`src/store`**: Les "stores" Zustand qui contiennent l'état global de l'application. Cela permet de partager des données entre des composants éloignés sans "prop drilling".
*   **`src/templates`**: Chaque fichier est un composant React qui représente un modèle de CV. Il prend les données du CV en props et les met en forme selon son propre style. Cette structure modulaire permet d'ajouter très facilement de nouveaux modèles.