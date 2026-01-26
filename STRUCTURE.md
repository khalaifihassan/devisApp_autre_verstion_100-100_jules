# ÉTAPE 4 : STRUCTURE DU PROJET

Une structure de projet bien organisée est la clé d'une application maintenable et scalable. Voici l'arborescence que nous allons adopter, conçue pour être modulaire et intuitive.

```
/
|-- .env.local              # Fichier pour les variables d'environnement (non versionné)
|-- .eslintrc.cjs           # Configuration ESLint
|-- .gitignore              # Fichiers et dossiers ignorés par Git
|-- index.html              # Point d'entrée HTML de l'application
|-- package.json            # Dépendances et scripts du projet
|-- postcss.config.js       # Configuration PostCSS (pour Tailwind CSS)
|-- tailwind.config.js      # Configuration Tailwind CSS
|-- tsconfig.json           # Configuration TypeScript
|-- vite.config.ts          # Configuration Vite
|
|-- /src
|   |-- main.tsx            # Point d'entrée principal de l'application React
|   |-- index.css           # Fichier CSS global (avec les directives Tailwind)
|   |
|   |-- /assets             # Fichiers statiques (images, polices, etc.)
|   |
|   |-- /components         # Composants React réutilisables
|   |   |-- /ui             # Petits composants d'interface (Button, Input, Card...)
|   |   |-- /layout         # Composants de mise en page (Navbar, Footer, Sidebar...)
|   |   |-- /cv             # Composants spécifiques à la création de CV (Editor, Preview...)
|   |
|   |-- /config             # Fichiers de configuration (ex: firebase.ts, i18n.ts)
|   |   |-- firebase.ts     # Initialisation et configuration de Firebase
|   |   |-- i18n.ts         # Configuration de la traduction (i18next)
|   |
|   |-- /constants          # Constantes globales (ex: routes, clés de stockage)
|   |
|   |-- /hooks              # Hooks React personnalisés (ex: useAuth, useCv)
|   |
|   |-- /lib                # Fonctions utilitaires (ex: date formatting, PDF generation)
|   |
|   |-- /pages              # Composants correspondant aux pages de l'application
|   |   |-- HomePage.tsx
|   |   |-- EditorPage.tsx
|   |   |-- LoginPage.tsx
|   |   |-- RegisterPage.tsx
|   |   |-- NotFoundPage.tsx
|   |
|   |-- /router             # Configuration du routing de l'application
|   |   |-- index.tsx       # Définition des routes avec React Router DOM
|   |
|   |-- /services           # Logique métier, communication avec les APIs (Firestore)
|   |   |-- authService.ts  # Fonctions liées à l'authentification (login, logout...)
|   |   |-- cvService.ts    # Fonctions CRUD pour les CV (create, read, update, delete)
|   |
|   |-- /store              # Gestion de l'état global avec Zustand
|   |   |-- useAuthStore.ts # Store pour l'état de l'authentification
|   |   |-- useCvStore.ts   # Store pour l'état du CV en cours d'édition
|   |
|   |-- /styles             # Fichiers de style globaux ou spécifiques (si nécessaire)
|   |
|   |-- /templates          # Composants React pour chaque modèle de CV
|   |   |-- ModernTemplate.tsx
|   |   |-- ProfessionalTemplate.tsx
|   |   |-- ... (les 7 modèles et plus)
|   |
|   |-- /types              # Définitions des types TypeScript (interfaces)
|       |-- cv.d.ts
|       |-- user.d.ts
```

## Responsabilités des modules clés

-   **`main.tsx`** : Le point de départ. Il injecte l'application React dans le DOM, initialise le routeur et les providers globaux (ex: i18next).

-   **/components** : Contient tous les composants React. La sous-division en `ui`, `layout`, et `cv` permet de garder une organisation claire entre les composants génériques et ceux spécifiques à un domaine.

-   **/config** : Centralise la configuration des services externes comme Firebase ou i18next. Cela permet de modifier facilement les clés d'API ou les paramètres sans avoir à chercher dans tout le code.

-   **/pages** : Chaque fichier correspond à une "vue" ou une "page" de l'application. Ces composants assemblent les composants plus petits des autres dossiers pour construire une interface complète.

-   **/services** : C'est la couche de logique métier. Toute interaction avec une source de données externe (ici, Firestore) doit passer par un service. Cela sépare clairement la logique de la présentation et rend le code plus facile à tester et à maintenir. Par exemple, si nous devions changer de backend, seul le dossier `/services` serait à modifier.

-   **/store** : Gère l'état global de l'application. Avec Zustand, chaque fichier (ou "slice") gère une partie de l'état (l'utilisateur connecté, le CV en cours d'édition), ce qui évite d'avoir un unique store monolithique.

-   **/templates** : Chaque modèle de CV est un composant React à part entière. Il prend les données du CV en props et les affiche. Cette approche rend l'ajout de nouveaux modèles très simple : il suffit de créer un nouveau composant dans ce dossier.
