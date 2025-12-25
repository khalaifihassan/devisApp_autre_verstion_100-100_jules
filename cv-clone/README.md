# CV.fr Clone

Ce projet est un clone fonctionnel du site CV.fr, créé dans un but d'apprentissage et de démonstration technique. Il est développé avec une stack moderne incluant React, Vite, Tailwind CSS, et Firebase.

## Structure du Projet

L'arborescence du projet est organisée de manière modulaire pour garantir la maintenabilité et la scalabilité :

```
cv-clone/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/               # Fichiers statiques (images, polices)
│   ├── components/
│   │   ├── common/           # Composants d'interface utilisateur réutilisables (Bouton, Input, Modal)
│   │   ├── cv/               # Composants liés à la création et à l'affichage des CVs
│   │   └── layout/           # Composants structurels (Header, Footer, Sidebar)
│   ├── constants/            # Constantes de l'application (routes, clés de configuration)
│   ├── hooks/                # Hooks React personnalisés
│   ├── lib/                  # Configuration et initialisation de bibliothèques externes (Firebase)
│   ├── locales/              # Fichiers de traduction pour l'internationalisation (i18n)
│   ├── pages/                # Composants représentant les pages de l'application
│   ├── services/             # Logique métier pour les interactions avec le backend (Firebase)
│   ├── store/                # Gestion de l'état global avec Zustand
│   ├── styles/               # Fichiers CSS globaux
│   ├── types/                # Définitions de types et d'interfaces TypeScript
│   ├── utils/                # Fonctions utilitaires
│   ├── App.tsx               # Composant racine de l'application
│   ├── index.css             # Fichier CSS principal avec les directives Tailwind
│   └── main.tsx              # Point d'entrée de l'application
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
└── tsconfig.json
```

## Lancement en Local

Pour faire fonctionner ce projet sur votre machine locale, suivez les étapes ci-dessous.

### Prérequis

- [Node.js](https://nodejs.org/) (version 18.x ou supérieure)
- [npm](https://www.npmjs.com/) (généralement inclus avec Node.js)

### Étapes d'Installation

1.  **Cloner le dépôt de code :**
    ```bash
    git clone <URL_DU_REPOSITORY>
    cd cv-clone
    ```

2.  **Installer les dépendances du projet :**
    Cette commande va télécharger et installer toutes les bibliothèques nécessaires définies dans le `package.json`.
    ```bash
    npm install
    ```

3.  **Configurer les variables d'environnement Firebase :**
    Créez un fichier nommé `.env.local` à la racine du projet. Ce fichier contiendra vos clés d'API Firebase.
    ```bash
    touch .env.local
    ```
    Ouvrez ce fichier et ajoutez les variables suivantes avec vos propres clés Firebase :
    ```
    VITE_FIREBASE_API_KEY="YOUR_API_KEY"
    VITE_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN"
    VITE_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
    VITE_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET"
    VITE_FIREBASE_MESSAGING_SENDER_ID="YOUR_MESSAGING_SENDER_ID"
    VITE_FIREBASE_APP_ID="YOUR_APP_ID"
    ```
    *Note : Vous pouvez trouver ces clés dans les paramètres de votre projet sur la console Firebase.*

4.  **Lancer le serveur de développement :**
    ```bash
    npm run dev
    ```
    L'application sera alors accessible dans votre navigateur à l'adresse `http://localhost:5173`. Le serveur se rechargera automatiquement à chaque modification du code source.

### Scripts Disponibles

-   `npm run dev`: Démarre le serveur de développement Vite.
-   `npm run build`: Compile l'application pour la production dans le dossier `dist/`.
-   `npm run lint`: Analyse le code source avec ESLint pour détecter les erreurs et les problèmes de style.
-   `npm run preview`: Démarre un serveur local pour prévisualiser la version de production.
