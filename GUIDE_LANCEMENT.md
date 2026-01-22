# Étape 7 : Lancement du Projet en Local

Ce guide décrit les étapes nécessaires pour installer les dépendances, configurer l'environnement et lancer le projet sur votre machine.

## 1. Prérequis

*   **Node.js** : Assurez-vous d'avoir une version LTS (Long Term Support) de Node.js installée. Vous pouvez la télécharger sur [le site officiel de Node.js](https://nodejs.org/).
*   **npm** ou **yarn** : Un gestionnaire de paquets est nécessaire. `npm` est inclus avec Node.js.

## 2. Installation des Dépendances

Une fois le projet cloné sur votre machine, ouvrez un terminal à la racine du projet et exécutez la commande suivante pour installer toutes les bibliothèques nécessaires :

```bash
npm install
```

Cette commande va lire le fichier `package.json` et télécharger toutes les dépendances listées dans le dossier `node_modules/`.

## 3. Variables d'Environnement

Le projet a besoin de se connecter à Firebase, et pour cela, il a besoin de clés d'API.

1.  **Créez un fichier `.env.local`** à la racine du projet.
2.  **Suivez les instructions du `GUIDE_FIREBASE.md` (Étape 4)** pour obtenir vos clés d'API Firebase.
3.  **Remplissez le fichier `.env.local`** avec ces clés, en respectant le préfixe `VITE_` :

    ```bash
    # .env.local

    VITE_FIREBASE_API_KEY="VOTRE_CLE_API"
    VITE_FIREBASE_AUTH_DOMAIN="VOTRE_DOMAINE_AUTH"
    VITE_FIREBASE_PROJECT_ID="VOTRE_ID_PROJET"
    VITE_FIREBASE_STORAGE_BUCKET="VOTRE_BUCKET_STORAGE"
    VITE_FIREBASE_MESSAGING_SENDER_ID="VOTRE_SENDER_ID"
    VITE_FIREBASE_APP_ID="VOTRE_APP_ID"
    ```

**Important :** Le fichier `.env.local` est personnel et ne doit jamais être partagé ou versionné sur Git.

## 4. Lancement du Serveur de Développement

Une fois les dépendances installées et les variables d'environnement configurées, vous pouvez lancer le serveur de développement local avec la commande suivante :

```bash
npm run dev
```

Cette commande va :
*   Démarrer un serveur de développement rapide grâce à Vite.
*   Ouvrir automatiquement l'application dans votre navigateur par défaut.
*   Recharger la page à chaque modification de fichier (Hot Module Replacement).

L'application sera généralement accessible à l'adresse **http://localhost:5173**.

## 5. Commandes `npm` Disponibles

Voici les scripts principaux définis dans le `package.json` :

*   `npm run dev` : Lance le serveur de développement.
*   `npm run build` : Crée une version optimisée de l'application pour la production dans le dossier `dist/`.
*   `npm run lint` : Lance ESLint pour analyser le code et détecter les erreurs de style ou les problèmes potentiels.
*   `npm run preview` : Démarre un serveur local pour prévisualiser la version de production après avoir exécuté `npm run build`.
