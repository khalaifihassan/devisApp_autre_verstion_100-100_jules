# Étape 7 : Guide de Lancement en Local

Ce document fournit les instructions nécessaires pour installer, configurer et lancer le projet en environnement de développement local.

## Prérequis

*   **Node.js** (version 18.x ou supérieure)
*   **npm** (généralement inclus avec Node.js)
*   Un compte **Firebase** (voir le guide `GUIDE_FIREBASE.md`)

## 1. Installation des Dépendances

1.  **Clonez le projet** depuis le dépôt Git.
2.  **Ouvrez un terminal** à la racine du projet.
3.  **Exécutez la commande suivante** pour installer toutes les dépendances listées dans `package.json` :

    ```bash
    npm install
    ```

## 2. Configuration des Variables d'Environnement

Le projet utilise Firebase pour le backend, et les clés d'API doivent être configurées localement.

1.  À la racine du projet, **créez un fichier** nommé `.env.local`.
2.  **Suivez les instructions** du document `GUIDE_FIREBASE.md` (section 3 et 4) pour obtenir vos clés d'API Firebase.
3.  **Copiez-collez** le contenu suivant dans votre fichier `.env.local` et **remplacez les valeurs** par vos propres clés :

    ```bash
    # .env.local

    # Clés de configuration de votre projet Firebase
    VITE_FIREBASE_API_KEY="your-api-key"
    VITE_FIREBASE_AUTH_DOMAIN="your-auth-domain"
    VITE_FIREBASE_PROJECT_ID="your-project-id"
    VITE_FIREBASE_STORAGE_BUCKET="your-storage-bucket"
    VITE_FIREBASE_MESSAGING_SENDER_ID="your-messaging-sender-id"
    VITE_FIREBASE_APP_ID="your-app-id"
    ```

**Important :** Le préfixe `VITE_` est obligatoire pour que Vite expose ces variables à l'application côté client. Le fichier `.env.local` est listé dans `.gitignore` et ne doit jamais être partagé ou versionné.

## 3. Lancement du Projet en Mode Développement

Une fois les dépendances installées et les variables d'environnement configurées, vous pouvez lancer le serveur de développement.

1.  **Exécutez la commande :**

    ```bash
    npm run dev
    ```

2.  Cela démarrera le serveur de développement Vite.
3.  **Ouvrez votre navigateur** et allez à l'adresse indiquée dans le terminal (généralement `http://localhost:5173`).

Le serveur de développement inclut le **Hot Module Replacement (HMR)**, ce qui signifie que toute modification dans le code source (`src/`) mettra à jour l'application dans le navigateur instantanément, sans avoir besoin de recharger la page manuellement.

## 4. Scripts npm Disponibles

Voici les principales commandes que vous trouverez dans le fichier `package.json` :

*   `npm run dev`: Lance le serveur de développement.
*   `npm run build`: Compile et optimise l'application pour la production. Les fichiers générés se trouveront dans le dossier `dist/`.
*   `npm run lint`: Lance ESLint pour analyser le code et détecter les erreurs de style ou de syntaxe.
*   `npm run preview`: Lance un serveur local pour prévisualiser le build de production (contenu du dossier `dist/`).
