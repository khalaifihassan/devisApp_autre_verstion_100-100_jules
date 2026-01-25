# Étape 7 : Guide de Lancement en Local

Ce guide explique comment installer, configurer et lancer le projet sur votre machine.

## 1. Prérequis

*   **Node.js** : Assurez-vous d'avoir Node.js installé (version 18.x ou supérieure).
*   **npm** : npm est inclus avec Node.js.
*   **Compte Firebase** : Vous devez avoir suivi le `GUIDE_FIREBASE.md` et avoir vos clés d'API.

## 2. Installation des Dépendances

1.  **Clonez le projet** (si ce n'est pas déjà fait).
2.  Ouvrez un terminal à la racine du projet.
3.  Exécutez la commande suivante pour installer toutes les dépendances listées dans `package.json` :

    ```bash
    npm install
    ```

## 3. Variables d'Environnement

1.  À la racine du projet, créez un fichier nommé `.env.local`.
2.  Copiez le contenu de `.env.example` (s'il existe) ou remplissez-le manuellement avec vos clés Firebase. Le fichier doit ressembler à ceci :

    ```bash
    # .env.local
    VITE_FIREBASE_API_KEY="VOTRE_API_KEY"
    VITE_FIREBASE_AUTH_DOMAIN="VOTRE_AUTH_DOMAIN"
    VITE_FIREBASE_PROJECT_ID="VOTRE_PROJECT_ID"
    VITE_FIREBASE_STORAGE_BUCKET="VOTRE_STORAGE_BUCKET"
    VITE_FIREBASE_MESSAGING_SENDER_ID="VOTRE_MESSAGING_SENDER_ID"
    VITE_FIREBASE_APP_ID="VOTRE_APP_ID"
    ```
    *   **Important** : Le fichier `.env.local` est listé dans `.gitignore` et ne doit jamais être partagé ou versionné.

## 4. Scripts npm

Le fichier `package.json` contient plusieurs scripts pour automatiser les tâches courantes :

*   `npm run dev` : Lance le serveur de développement avec Vite. C'est la commande que vous utiliserez le plus souvent. Le site sera accessible sur `http://localhost:5173` (ou un autre port s'il est déjà utilisé). Le serveur se recharge automatiquement à chaque modification de fichier.

*   `npm run build` : Crée une version de production de l'application. Les fichiers optimisés sont générés dans le dossier `/dist`.

*   `npm run lint` : Lance ESLint pour analyser le code et détecter les erreurs de style ou les bugs potentiels.

*   `npm run preview` : Lance un serveur local pour prévisualiser la version de production (celle du dossier `/dist`).

## 5. Lancement du Projet

Pour démarrer l'application en mode développement, exécutez simplement :

```bash
npm run dev
```

Ouvrez votre navigateur et allez à l'adresse indiquée par le terminal. Vous devriez voir la page d'accueil de l'application.
