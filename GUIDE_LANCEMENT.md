# ÉTAPE 7 : GUIDE DE LANCEMENT EN LOCAL

Ce guide vous explique comment installer, configurer et lancer le projet sur votre machine.

## 1. Prérequis

-   **Node.js** (version 18.x ou supérieure)
-   **npm** (généralement inclus avec Node.js)
-   Un éditeur de code (ex: **Visual Studio Code**)

## 2. Installation des dépendances

1.  **Clonez le projet** depuis votre dépôt Git.
2.  Ouvrez un terminal à la racine du projet.
3.  Exécutez la commande suivante pour installer toutes les dépendances listées dans le fichier `package.json` :

    ```bash
    npm install
    ```

## 3. Configuration des variables d'environnement

1.  À la racine du projet, **créez un fichier** nommé `.env.local`.
2.  Ce fichier contiendra vos clés d'API Firebase. Vous devez le remplir en suivant les instructions du `GUIDE_FIREBASE.md` (Étape 4).

    **Exemple de contenu pour `.env.local` :**
    ```
    VITE_FIREBASE_API_KEY="VOTRE_CLE_API"
    VITE_FIREBASE_AUTH_DOMAIN="VOTRE_DOMAINE_AUTH"
    VITE_FIREBASE_PROJECT_ID="VOTRE_ID_PROJET"
    VITE_FIREBASE_STORAGE_BUCKET="VOTRE_BUCKET_STORAGE"
    VITE_FIREBASE_MESSAGING_SENDER_ID="VOTRE_SENDER_ID"
    VITE_FIREBASE_APP_ID="VOTRE_APP_ID"
    ```
    **Important** : Le fichier `.env.local` est ignoré par Git (`.gitignore`) pour ne jamais exposer vos clés secrètes dans le code source.

## 4. Lancement du projet en mode développement

Une fois les dépendances installées et les variables d'environnement configurées, vous pouvez lancer le serveur de développement.

1.  Exécutez la commande :
    ```bash
    npm run dev
    ```
2.  Cette commande démarre un serveur de développement local (généralement sur `http://localhost:5173`).
3.  Ouvrez cette URL dans votre navigateur.
4.  L'application se rechargera automatiquement à chaque modification que vous apporterez au code source.

## 5. Scripts NPM utiles

Le fichier `package.json` contiendra plusieurs scripts pour vous aider à gérer le projet :

-   `npm run dev`: Lance le serveur de développement avec rechargement à chaud.
-   `npm run build`: Compile et optimise l'application pour la production. Les fichiers seront générés dans le dossier `/dist`.
-   `npm run lint`: Analyse le code source avec ESLint pour détecter les erreurs de style et les problèmes potentiels.
-   `npm run preview`: Lance un serveur local pour prévisualiser le build de production (après avoir exécuté `npm run build`).

C'est tout ! Le projet est maintenant prêt à être utilisé et développé en local.
