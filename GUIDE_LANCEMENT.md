# Guide de Lancement en Local

Ce document explique comment installer, configurer et lancer le projet CV Builder Clone sur votre machine locale.

## 1. Prérequis

Avant de commencer, assurez-vous d'avoir installé :

*   **Node.js** : Version 18.x ou supérieure. (Vous pouvez le télécharger sur [nodejs.org](https://nodejs.org/)).
*   **npm** ou **yarn** : Un gestionnaire de paquets pour JavaScript. npm est inclus avec Node.js.

## 2. Installation des Dépendances

1.  **Clonez le projet :**
    Si vous utilisez Git, clonez le dépôt sur votre machine.
    ```bash
    git clone <URL_DU_PROJET>
    cd cv-builder-clone
    ```

2.  **Installez les dépendances :**
    Cette commande va télécharger toutes les bibliothèques nécessaires (React, Vite, Tailwind, etc.) définies dans le fichier `package.json`.

    ```bash
    npm install
    ```
    *(ou `yarn install` si vous utilisez Yarn)*

## 3. Configuration des Variables d'Environnement

Pour que l'application puisse se connecter à Firebase, vous devez fournir vos clés d'API personnelles. Ces clés sont stockées localement et ne doivent jamais être partagées ou versionnées avec Git.

1.  **Créez le fichier `.env.local` :**
    À la racine du projet, créez un nouveau fichier nommé `.env.local`.

2.  **Ajoutez vos clés Firebase :**
    Copiez le contenu suivant dans votre fichier `.env.local` et remplacez les valeurs `"..."` par les clés que vous avez récupérées depuis votre console Firebase.

    *Pour savoir comment obtenir ces clés, suivez l'**Étape 3** du document `GUIDE_FIREBASE.md`.*

    ```.env.local
    # Clés Firebase
    VITE_FIREBASE_API_KEY="AIzaSy..."
    VITE_FIREBASE_AUTH_DOMAIN="votre-projet.firebaseapp.com"
    VITE_FIREBASE_PROJECT_ID="votre-projet"
    VITE_FIREBASE_STORAGE_BUCKET="votre-projet.appspot.com"
    VITE_FIREBASE_MESSAGING_SENDER_ID="1234567890"
    VITE_FIREBASE_APP_ID="1:12345:web:abcdef"
    ```
    **Important :** Le préfixe `VITE_` est obligatoire pour que Vite puisse exposer ces variables à votre application.

## 4. Lancement du Projet

Une fois les dépendances installées et les variables d'environnement configurées, vous pouvez lancer le serveur de développement.

1.  **Exécutez la commande de développement :**
    ```bash
    npm run dev
    ```

2.  **Ouvrez votre navigateur :**
    Le terminal vous indiquera l'adresse sur laquelle le serveur est lancé, généralement `http://localhost:5173`. Ouvrez cette URL dans votre navigateur.

    L'application se rechargera automatiquement à chaque modification que vous apporterez au code source.

## 5. Commandes NPM Disponibles

Voici les scripts principaux définis dans le `package.json` :

*   `npm run dev` : Lance le serveur de développement avec rechargement à chaud.
*   `npm run build` : Compile et optimise l'application pour la production. Les fichiers générés se trouveront dans le dossier `dist/`.
*   `npm run lint` : Lance ESLint pour analyser le code et détecter les erreurs de style ou les problèmes potentiels.
*   `npm run preview` : Lance un serveur local pour prévisualiser le build de production (après avoir exécuté `npm run build`).
