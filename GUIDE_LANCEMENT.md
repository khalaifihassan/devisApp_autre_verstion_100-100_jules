# ÉTAPE 7 – LANCEMENT EN LOCAL

Ce guide explique comment installer, configurer et lancer le projet sur votre machine.

## 1. Prérequis

*   [Node.js](https://nodejs.org/) (version 18.x ou supérieure)
*   [npm](https://www.npmjs.com/) (généralement inclus avec Node.js)
*   Un compte [Firebase](https://firebase.google.com/)

## 2. Installation des Dépendances

1.  Clonez le projet depuis le repository Git.
2.  Ouvrez un terminal à la racine du projet.
3.  Exécutez la commande suivante pour installer toutes les dépendances listées dans le `package.json` :

    ```bash
    npm install
    ```

## 3. Variables d'Environnement

Le projet utilise Firebase pour le backend. Vous devez fournir vos propres clés d'API Firebase pour que l'application puisse s'y connecter.

1.  Suivez les étapes 1 à 3 du [GUIDE_FIREBASE.md](./GUIDE_FIREBASE.md) pour créer votre projet Firebase et obtenir vos clés.
2.  À la racine du projet, créez une copie du fichier `.env.example` (s'il existe) et nommez-la `.env.local`. S'il n'existe pas, créez simplement le fichier `.env.local`.
3.  Remplissez le fichier `.env.local` avec vos clés Firebase, en respectant le préfixe `VITE_` :

    ```
    VITE_FIREBASE_API_KEY="VOTRE_API_KEY"
    VITE_FIREBASE_AUTH_DOMAIN="VOTRE_AUTH_DOMAIN"
    VITE_FIREBASE_PROJECT_ID="VOTRE_PROJECT_ID"
    VITE_FIREBASE_STORAGE_BUCKET="VOTRE_STORAGE_BUCKET"
    VITE_FIREBASE_MESSAGING_SENDER_ID="VOTRE_MESSAGING_SENDER_ID"
    VITE_FIREBASE_APP_ID="VOTRE_APP_ID"
    ```

    **Important :** Le fichier `.env.local` est listé dans le `.gitignore` et ne doit jamais être partagé ou versionné. Il contient des informations sensibles.

## 4. Lancement du Projet

Une fois les dépendances installées et les variables d'environnement configurées, vous pouvez lancer le serveur de développement.

```bash
npm run dev
```

Cette commande va démarrer un serveur de développement local (généralement sur `http://localhost:5173`). Le serveur se recharge automatiquement à chaque modification de fichier (Hot Module Replacement).

## 5. Autres Commandes `npm` Utiles

*   **Compiler pour la production :**
    ```bash
    npm run build
    ```
    Cette commande crée une version optimisée de l'application dans le dossier `/dist`, prête à être déployée.

*   **Linter le code :**
    ```bash
    npm run lint
    ```
    Cette commande analyse le code source avec ESLint pour détecter les erreurs de style et les problèmes potentiels. Il est recommandé de l'exécuter avant de soumettre des modifications.
