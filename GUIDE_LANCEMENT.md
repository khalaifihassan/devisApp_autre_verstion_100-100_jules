# ÉTAPE 7 – GUIDE DE LANCEMENT EN LOCAL

Ce guide explique comment installer, configurer et lancer le projet sur votre machine locale.

## Prérequis

*   **Node.js** (version 18.x ou supérieure)
*   **npm** (généralement inclus avec Node.js)
*   Un éditeur de code (ex: **VSCode**)

## 1. Installation des Dépendances

1.  **Clonez le projet :**
    ```bash
    git clone <URL_DU_REPOSITORY>
    cd <NOM_DU_DOSSIER>
    ```

2.  **Installez les dépendances npm :**
    Cette commande va télécharger et installer tous les paquets listés dans le fichier `package.json`.
    ```bash
    npm install
    ```

## 2. Configuration des Variables d'Environnement

Le projet a besoin de se connecter aux services Firebase, qui nécessitent des clés d'API.

1.  **Créez un fichier `.env.local`** à la racine du projet. Ce fichier est ignoré par Git pour des raisons de sécurité.

2.  **Suivez le `GUIDE_FIREBASE.md`** (section 3 et 4) pour obtenir vos clés d'API Firebase.

3.  **Remplissez le fichier `.env.local`** avec les clés que vous avez récupérées :
    ```bash
    # .env.local
    VITE_FIREBASE_API_KEY="VOTRE_API_KEY"
    VITE_FIREBASE_AUTH_DOMAIN="VOTRE_AUTH_DOMAIN"
    VITE_FIREBASE_PROJECT_ID="VOTRE_PROJECT_ID"
    VITE_FIREBASE_STORAGE_BUCKET="VOTRE_STORAGE_BUCKET"
    VITE_FIREBASE_MESSAGING_SENDER_ID="VOTRE_MESSAGING_SENDER_ID"
    VITE_FIREBASE_APP_ID="VOTRE_APP_ID"
    ```
    **Important :** Le préfixe `VITE_` est obligatoire pour que Vite expose ces variables à l'application côté client.

## 3. Lancement du Projet en Mode Développement

Une fois les dépendances installées et les variables d'environnement configurées, vous pouvez lancer le serveur de développement.

1.  **Exécutez la commande suivante :**
    ```bash
    npm run dev
    ```

2.  **Ouvrez votre navigateur :** Le terminal vous indiquera l'adresse sur laquelle le projet est accessible (généralement `http://localhost:5173`).

Le serveur de développement inclut le **Hot Module Replacement (HMR)**, ce qui signifie que la plupart de vos modifications dans le code source seront visibles instantanément dans le navigateur sans avoir besoin de recharger la page.

## 4. Scripts npm Utiles

Le fichier `package.json` contient plusieurs scripts pour vous aider dans le développement :

*   **`npm run dev`**: Lance le serveur de développement.
*   **`npm run build`**: Crée une version optimisée du projet pour la production dans le dossier `dist/`.
*   **`npm run lint`**: Analyse le code source avec ESLint pour détecter les erreurs de code et de style.
*   **`npm run preview`**: Lance un serveur local pour prévisualiser la version de production (après avoir exécuté `npm run build`).
