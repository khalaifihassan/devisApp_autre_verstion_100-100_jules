# ÉTAPE 7 – LANCEMENT DU PROJET EN LOCAL

Ce guide explique comment installer, configurer et lancer le projet sur votre machine locale pour le développement.

## Prérequis

*   [Node.js](https://nodejs.org/) (version 18 ou supérieure recommandée)
*   [npm](https://www.npmjs.com/) (généralement inclus avec Node.js)
*   Un compte Firebase (voir le [guide Firebase](FIREBASE_GUIDE.md))

## 1. Installation des Dépendances

Clonez le projet sur votre machine, puis naviguez dans le répertoire du projet et installez les dépendances npm.

```bash
# Naviguer dans le répertoire du projet
cd cv-clone

# Installer les dépendances
npm install
```

## 2. Configuration des Variables d'Environnement

Le projet utilise des variables d'environnement pour stocker les clés d'API Firebase.

1.  **Créez un fichier `.env.local`** à la racine du projet. Vous pouvez dupliquer le fichier d'exemple s'il existe (`cp .env.example .env.local`).
2.  **Remplissez ce fichier** avec les clés de votre projet Firebase. Référez-vous à l'étape 3 du [guide Firebase](FIREBASE_GUIDE.md) pour savoir où les trouver.

    ```ini
    # .env.local

    VITE_FIREBASE_API_KEY="VOTRE_API_KEY"
    VITE_FIREBASE_AUTH_DOMAIN="VOTRE_AUTH_DOMAIN"
    VITE_FIREBASE_PROJECT_ID="VOTRE_PROJECT_ID"
    VITE_FIREBASE_STORAGE_BUCKET="VOTRE_STORAGE_BUCKET"
    VITE_FIREBASE_MESSAGING_SENDER_ID="VOTRE_SENDER_ID"
    VITE_FIREBASE_APP_ID="VOTRE_APP_ID"
    ```

    **Important :** Le préfixe `VITE_` est obligatoire pour que Vite expose ces variables à votre code frontend.

## 3. Commandes NPM Utiles

Le fichier `package.json` définit plusieurs scripts pour automatiser les tâches de développement.

*   **Lancer le serveur de développement :**
    *   Cette commande démarre un serveur de développement local avec le Hot Module Replacement (HMR) activé, ce qui permet de voir vos changements en temps réel.
    *   ```bash
        npm run dev
        ```
    *   L'application sera généralement accessible à l'adresse `http://localhost:5173`.

*   **Builder le projet pour la production :**
    *   Cette commande compile et optimise le code TypeScript et les assets pour le déploiement.
    *   ```bash
        npm run build
        ```
    *   Les fichiers prêts pour la production seront générés dans le dossier `dist/`.

*   **Linter le code :**
    *   Cette commande analyse le code source pour trouver et signaler les erreurs de style ou de syntaxe, selon la configuration ESLint.
    *   ```bash
        npm run lint
        ```

*   **Prévisualiser le build de production :**
    *   Cette commande démarre un serveur web simple pour servir les fichiers du dossier `dist/`, vous permettant de tester le build de production localement.
    *   ```bash
        npm run preview
        ```

## 4. Lancement du Projet

Une fois les dépendances installées et les variables d'environnement configurées, vous pouvez lancer le projet :

```bash
npm run dev
```

Ouvrez votre navigateur et allez à l'adresse indiquée (généralement `http://localhost:5173`) pour voir l'application fonctionner.
