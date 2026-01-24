# Étape 7 : Guide de Lancement en Local

Ce document explique comment installer, configurer et lancer le projet `cv-builder-clone` sur votre machine.

## Prérequis

- **Node.js** : Version 18.x ou supérieure.
- **npm** (ou yarn/pnpm) : npm est inclus avec Node.js.
- Un compte Firebase (voir `GUIDE_FIREBASE.md`).

## 1. Installation des Dépendances

1.  **Clonez le projet** (si ce n'est pas déjà fait) :
    ```bash
    git clone <URL_DU_REPOSITORY>
    cd cv-builder-clone
    ```

2.  **Installez les dépendances** :
    Ce projet utilise des paquets de l'écosystème Node.js. La commande suivante télécharge et installe tout ce qui est nécessaire, en se basant sur le fichier `package.json`.
    ```bash
    npm install
    ```
    Cette commande va créer un dossier `node_modules` qui contient toutes les librairies nécessaires au projet.

## 2. Configuration des Variables d'Environnement

Le projet a besoin de se connecter à Firebase, et pour cela, il a besoin de clés d'API secrètes. Ces clés ne doivent jamais être stockées directement dans le code (pour des raisons de sécurité).

1.  À la racine du projet, créez un fichier nommé `.env.local`.
2.  Ouvrez ce fichier et remplissez-le avec les clés que vous avez récupérées depuis votre console Firebase (voir `GUIDE_FIREBASE.md` à l'étape 3).

    **Exemple de contenu pour `.env.local`** :
    ```.env.local
    VITE_FIREBASE_API_KEY="VOTRE_API_KEY"
    VITE_FIREBASE_AUTH_DOMAIN="VOTRE_AUTH_DOMAIN"
    VITE_FIREBASE_PROJECT_ID="VOTRE_PROJECT_ID"
    VITE_FIREBASE_STORAGE_BUCKET="VOTRE_STORAGE_BUCKET"
    VITE_FIREBASE_MESSAGING_SENDER_ID="VOTRE_SENDER_ID"
    VITE_FIREBASE_APP_ID="VOTRE_APP_ID"
    ```
    - Le préfixe `VITE_` est **obligatoire** pour que Vite puisse exposer ces variables à votre application frontend en toute sécurité.

## 3. Lancement du Projet

Une fois les dépendances installées et les variables d'environnement configurées, vous pouvez lancer le serveur de développement.

```bash
npm run dev
```

Cette commande va :
1.  Démarrer un serveur de développement local (généralement sur `http://localhost:5173`).
2.  Ouvrir automatiquement votre navigateur à cette adresse.
3.  Activer le **Hot Module Replacement (HMR)** : toute modification que vous ferez dans le code source (`.tsx`, `.css`) sera visible instantanément dans le navigateur, sans avoir à recharger la page.

## 4. Scripts npm Disponibles

Le fichier `package.json` définit plusieurs scripts pour automatiser des tâches :

- **`npm run dev`** : Lance le serveur de développement. C'est la commande que vous utiliserez le plus souvent.
- **`npm run build`** : Crée une version optimisée du projet pour la production. Le résultat est placé dans le dossier `dist/`. C'est ce dossier que vous déploieriez sur un serveur web.
- **`npm run lint`** : Analyse le code avec ESLint pour détecter les erreurs de style et les problèmes potentiels de code.
- **`npm run preview`** : Permet de prévisualiser localement le build de production généré par `npm run build`.

---
Le projet est maintenant prêt à être utilisé en local !
