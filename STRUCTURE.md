# Étape 4 : Structure du Projet

Une architecture de projet bien définie est essentielle pour la maintenabilité et la scalabilité. Voici l'arborescence cible pour notre clone de CV.fr.

```
/
|-- .env.local            # Fichier pour les variables d'environnement (clés Firebase)
|-- .gitignore            # Fichier pour ignorer les fichiers non désirés (node_modules, .env.local)
|-- index.html            # Point d'entrée HTML de l'application Vite
|-- package.json          # Dépendances et scripts du projet
|-- tailwind.config.js    # Fichier de configuration pour Tailwind CSS
|-- postcss.config.js     # Fichier de configuration pour PostCSS (nécessaire pour Tailwind)
|-- tsconfig.json         # Fichier de configuration TypeScript
|-- vite.config.ts        # Fichier de configuration de Vite
|-- README.md             # Documentation générale du projet
|-- ANALYSE.md            # Analyse technique (Étape 1)
|-- STRUCTURE.md          # Ce fichier
|-- GUIDE_FIREBASE.md     # Guide de configuration Firebase
|-- GUIDE_LANCEMENT.md    # Guide de lancement en local
|-- /src
    |-- main.tsx          # Point d'entrée de l'application React
    |-- index.css         # Fichier CSS global (avec les directives Tailwind)
    |-- /components       # Composants React réutilisables
    |   |-- /ui           # Petits composants d'interface (Button, Input, Card, etc.)
    |   |-- /layout       # Composants de mise en page (Navbar, Footer, Sidebar)
    |   |-- /cv           # Composants spécifiques à la création de CV (Editor, Preview, TemplateSelector)
    |
    |-- /pages            # Composants représentant les pages de l'application
    |   |-- HomePage.tsx
    |   |-- EditorPage.tsx
    |   |-- AuthPage.tsx
    |   |-- NotFoundPage.tsx
    |
    |-- /services         # Logique métier et communication avec les APIs externes (Firebase)
    |   |-- firebase.ts   # Configuration et initialisation de Firebase SDK
    |   |-- authService.ts # Fonctions liées à l'authentification (login, logout, signup)
    |   |-- firestoreService.ts # Fonctions pour interagir avec Firestore (CRUD pour les CV)
    |   |-- storageService.ts # Fonctions pour interagir avec Firebase Storage (upload d'images)
    |
    |-- /store            # Gestion de l'état global avec Zustand
    |   |-- userStore.ts  # Store pour les informations de l'utilisateur connecté
    |   |-- cvStore.ts    # Store pour les données du CV en cours d'édition
    |
    |-- /hooks            # Hooks React personnalisés
    |   |-- useAuth.ts    # Hook pour accéder facilement à l'état de l'authentification
    |
    |-- /models           # Définitions des types et interfaces TypeScript
    |   |-- user.d.ts     # Interface pour l'objet User
    |   |-- cv.d.ts       # Interface pour la structure d'un CV
    |
    |-- /templates        # Logique et styles des différents modèles de CV
    |   |-- /Modern       # Composants et styles pour le CV "Moderne"
    |   |   |-- ModernTemplate.tsx
    |   |   |-- modern.css
    |   |-- /Professional
    |   |-- ... (autres modèles)
    |
    |-- /lib              # Utilitaires et helpers
    |   |-- i18n.ts       # Configuration de l'internationalisation (i18next)
    |   |-- pdfGenerator.ts # Fonctions pour l'export en PDF
    |
    |-- /assets           # Fichiers statiques (images, polices)
```

## Responsabilités des Modules

*   **`src/components`**: Contient tous les composants React. Ils sont organisés par fonctionnalité (`cv`, `layout`) ou par usage (`ui` pour les composants génériques). L'objectif est de maximiser la réutilisabilité.
*   **`src/pages`**: Chaque fichier correspond à une route (une page) de l'application. Ces composants assemblent les composants de `layout` et de `features` pour construire une vue complète.
*   **`src/services`**: Sépare la logique métier de la couche de présentation. Toute interaction avec Firebase est encapsulée ici. Cela rend le code plus propre et plus facile à tester.
*   **`src/store`**: Centralise la gestion de l'état. `cvStore` contiendra l'état du CV en cours de modification, permettant une synchronisation parfaite et en temps réel entre le formulaire d'édition et l'aperçu.
*   **`src/hooks`**: Pour extraire et réutiliser de la logique avec état entre les composants (par exemple, la gestion de l'état de l'utilisateur).
*   **`src/models`**: L'utilisation de TypeScript nous oblige à définir clairement la forme de nos données. Ce dossier centralise toutes les interfaces.
*   **`src/templates`**: Chaque modèle de CV est un composant React indépendant. Cette modularité permet d'ajouter très facilement de nouveaux modèles à l'avenir.
*   **`src/lib`**: Fonctions utilitaires transverses qui peuvent être utilisées n'importe où dans l'application.
