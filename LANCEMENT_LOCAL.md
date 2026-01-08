# ÉTAPE 7 – LANCEMENT DU PROJET EN LOCAL

Ce guide explique comment installer, configurer et lancer le projet sur votre machine locale pour le développement.

---

## 1. Prérequis

Assurez-vous d'avoir les outils suivants installés sur votre système :
-   **Node.js** (version 18 ou supérieure)
-   **npm** (généralement inclus avec Node.js)
-   **Git** (pour cloner le projet)

---

## 2. Installation des Dépendances

1.  **Clonez le projet** depuis le dépôt Git (si applicable) ou assurez-vous d'être à la racine du projet.

2.  **Installez les dépendances** du projet à l'aide de npm. Ouvrez un terminal à la racine du projet et exécutez la commande :
    ```bash
    npm install
    ```
    Cette commande va télécharger et installer toutes les librairies listées dans le fichier `package.json`.

---

## 3. Configuration des Variables d'Environnement

Le projet a besoin de se connecter à Firebase, et les clés d'API ne doivent pas être stockées directement dans le code.

1.  À la racine du projet, créez un fichier nommé `.env.local`. Ce fichier sera ignoré par Git pour des raisons de sécurité.

2.  Remplissez ce fichier avec les clés Firebase que vous avez récupérées (voir `GUIDE_FIREBASE.md`) :
    ```
    # Clés de configuration Firebase
    VITE_FIREBASE_API_KEY="VOTRE_API_KEY"
    VITE_FIREBASE_AUTH_DOMAIN="VOTRE_AUTH_DOMAIN"
    VITE_FIREBASE_PROJECT_ID="VOTRE_PROJECT_ID"
    VITE_FIREBASE_STORAGE_BUCKET="VOTRE_STORAGE_BUCKET"
    VITE_FIREBASE_MESSAGING_SENDER_ID="VOTRE_MESSAGING_SENDER_ID"
    VITE_FIREBASE_APP_ID="VOTRE_APP_ID"
    ```
    **Important** : Le préfixe `VITE_` est obligatoire pour que Vite puisse exposer ces variables à l'application côté client.

---

## 4. Lancement du Projet

Une fois les dépendances installées et les variables d'environnement configurées, vous pouvez lancer le serveur de développement.

1.  Exécutez la commande suivante dans votre terminal :
    ```bash
    npm run dev
    ```

2.  Cette commande va démarrer le serveur de développement Vite. Vous devriez voir un message dans votre terminal indiquant l'adresse locale où l'application est accessible, généralement :
    ```
    > Local: http://localhost:5173/
    ```

3.  Ouvrez votre navigateur web et rendez-vous à cette adresse. L'application devrait se charger, et vous bénéficierez du *Hot Module Replacement (HMR)*, ce qui signifie que vos modifications dans le code seront appliquées instantanément sans avoir besoin de rafraîchir la page.

---

## 5. Autres Commandes `npm` utiles

-   **`npm run build`** : Pour compiler et optimiser l'application pour la production. Les fichiers seront générés dans le dossier `dist/`.
-   **`npm run lint`** : Pour analyser le code avec ESLint et détecter les erreurs de style ou les problèmes potentiels.
-   **`npm run preview`** : Pour lancer un serveur local qui sert le build de production (contenu du dossier `dist/`). Utile pour vérifier le comportement de l'application après la compilation.
