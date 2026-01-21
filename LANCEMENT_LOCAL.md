# Étape 7 – Lancement en Local

Ce guide explique comment installer, configurer et lancer le projet sur votre machine locale.

## 1. Prérequis

Assurez-vous d'avoir installé :
-   **Node.js** (version 18.x ou supérieure)
-   **npm** (généralement inclus avec Node.js)

## 2. Installation des dépendances

1.  **Clonez le dépôt** (si ce n'est pas déjà fait) :
    ```bash
    git clone <URL_DU_DEPOT>
    cd cv-builder-clone
    ```
2.  **Installez les paquets npm** :
    Cette commande va télécharger et installer toutes les bibliothèques nécessaires listées dans le fichier `package.json`.
    ```bash
    npm install
    ```

## 3. Variables d'environnement

Le projet utilise Firebase pour le backend, et vous devez fournir vos propres clés d'API pour que l'application puisse s'y connecter.

1.  **Suivez le guide `CONNEXION_FIREBASE.md`** pour créer votre projet Firebase et obtenir vos clés d'API.
2.  **Créez un fichier `.env.local`** à la racine du projet.
3.  **Copiez-collez** vos clés dans ce fichier, comme ceci :

    ```
    # Clés d'API Firebase
    VITE_FIREBASE_API_KEY="VOTRE_API_KEY"
    VITE_FIREBASE_AUTH_DOMAIN="VOTRE_AUTH_DOMAIN"
    VITE_FIREBASE_PROJECT_ID="VOTRE_PROJECT_ID"
    VITE_FIREBASE_STORAGE_BUCKET="VOTRE_STORAGE_BUCKET"
    VITE_FIREBASE_MESSAGING_SENDER_ID="VOTRE_MESSAGING_SENDER_ID"
    VITE_FIREBASE_APP_ID="VOTRE_APP_ID"
    ```

    **Important** : Le préfixe `VITE_` est obligatoire pour que Vite expose ces variables à l'application côté client. Le fichier `.env.local` est ignoré par Git pour des raisons de sécurité.

## 4. Lancement du serveur de développement

Une fois les dépendances installées et les variables d'environnement configurées, vous pouvez lancer le serveur de développement.

```bash
npm run dev
```

Cette commande va :
-   Démarrer un serveur de développement local (généralement sur `http://localhost:5173`).
-   Activer le Hot Module Replacement (HMR), ce qui signifie que les modifications que vous apportez au code seront visibles dans le navigateur quasi-instantanément, sans avoir à recharger la page.

## 5. Autres commandes npm utiles

-   **`npm run build`** :
    Compile et optimise l'application pour la production. Les fichiers statiques sont générés dans le dossier `/dist`.

-   **`npm run lint`** :
    Lance ESLint pour analyser le code et détecter les éventuelles erreurs ou incohérences de style de code.

-   **`npm run preview`** :
    Lance un serveur local pour prévisualiser le build de production généré par `npm run build`. C'est un bon moyen de vérifier que tout fonctionne comme prévu avant de déployer.
