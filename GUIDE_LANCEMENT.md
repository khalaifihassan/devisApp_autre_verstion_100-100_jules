# Étape 7 : Guide de Lancement en Local

Ce document explique comment installer et lancer le projet sur votre machine de développement.

## Prérequis

-   **Node.js** : Assurez-vous d'avoir une version LTS (Long Term Support) de Node.js installée. Vous pouvez la télécharger sur [le site officiel de Node.js](https://nodejs.org/).
-   **npm** ou **yarn** : Un gestionnaire de paquets JavaScript. npm est installé par défaut avec Node.js.
-   **Un compte Firebase** : Vous devez avoir suivi le `GUIDE_FIREBASE.md` pour créer votre projet et obtenir vos clés d'API.

## 1. Installation des Dépendances

1.  Clonez le dépôt Git sur votre machine locale.
2.  Ouvrez un terminal à la racine du projet.
3.  Exécutez la commande suivante pour installer toutes les dépendances listées dans le fichier `package.json` :

    ```bash
    npm install
    ```

    Cette commande va créer un dossier `node_modules` contenant tous les paquets nécessaires au fonctionnement du projet.

## 2. Configuration des Variables d'Environnement

1.  À la racine du projet, créez un fichier nommé `.env.local`. Ce fichier contiendra vos clés d'API Firebase et ne sera pas suivi par Git (pour des raisons de sécurité).
2.  Copiez le contenu ci-dessous dans votre fichier `.env.local` et remplacez les valeurs par les vôtres (obtenues à l'étape 3 du `GUIDE_FIREBASE.md`).

    ```
    VITE_FIREBASE_API_KEY="VOTRE_API_KEY"
    VITE_FIREBASE_AUTH_DOMAIN="VOTRE_AUTH_DOMAIN"
    VITE_FIREBASE_PROJECT_ID="VOTRE_PROJECT_ID"
    VITE_FIREBASE_STORAGE_BUCKET="VOTRE_STORAGE_BUCKET"
    VITE_FIREBASE_MESSAGING_SENDER_ID="VOTRE_MESSAGING_SENDER_ID"
    VITE_FIREBASE_APP_ID="VOTRE_APP_ID"
    ```

    **Important** : Le préfixe `VITE_` est essentiel pour que Vite puisse exposer ces variables à votre application.

## 3. Lancement du Serveur de Développement

Une fois les dépendances installées et les variables d'environnement configurées, vous pouvez lancer le serveur de développement.

Exécutez la commande :

```bash
npm run dev
```

Cette commande va :
-   Démarrer un serveur de développement local (généralement sur `http://localhost:5173`).
-   Ouvrir automatiquement votre navigateur à cette adresse.
-   Activer le **Hot Module Replacement (HMR)** : toute modification que vous ferez dans le code source (`src`) sera visible instantanément dans le navigateur sans avoir à recharger la page.

## Commandes NPM Utiles

Le fichier `package.json` définit plusieurs scripts pour automatiser les tâches courantes :

-   `npm run dev` : Lance le serveur de développement (ce que vous venez de faire).
-   `npm run build` : Compile et optimise l'application pour la production. Le résultat est généré dans le dossier `dist`.
-   `npm run lint` : Lance ESLint pour analyser le code et détecter les erreurs de style ou les problèmes potentiels.
-   `npm run preview` : Lance un serveur local pour prévisualiser le build de production (après avoir exécuté `npm run build`).

Le projet est maintenant prêt à être utilisé et développé en local !
