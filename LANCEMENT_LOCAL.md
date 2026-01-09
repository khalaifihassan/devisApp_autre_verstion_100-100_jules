# ÉTAPE 7 : Lancement du Projet en Local

Ce document explique comment installer, configurer et lancer le projet sur votre machine de développement.

## Prérequis

- **Node.js** : Assurez-vous d'avoir une version LTS (Long Term Support) de Node.js installée. Vous pouvez la télécharger sur [nodejs.org](https://nodejs.org/).
- **npm** ou **yarn** : Un gestionnaire de paquets JavaScript. npm est inclus avec Node.js.

## 1. Installation des Dépendances

1.  **Clonez le projet** depuis le dépôt Git (si applicable) ou assurez-vous d'être à la racine du projet `cv-clone/`.
2.  **Ouvrez un terminal** dans le dossier du projet.
3.  **Exécutez la commande** suivante pour installer toutes les dépendances listées dans le fichier `package.json` :

    ```bash
    npm install
    ```

    Cette commande va créer un dossier `node_modules/` contenant toutes les librairies nécessaires au bon fonctionnement du projet (React, Vite, Firebase, Tailwind CSS, etc.).

## 2. Configuration des Variables d'Environnement

Pour que l'application puisse se connecter à votre projet Firebase, vous devez lui fournir les clés d'API. Pour des raisons de sécurité, ces clés ne doivent jamais être écrites en dur dans le code. Nous utilisons un fichier `.env.local` pour cela.

1.  À la racine du projet, créez un fichier nommé `.env.local`.
2.  Ouvrez ce fichier et copiez-y le contenu suivant, en remplaçant les `xxxxx` par les vraies valeurs que vous avez récupérées à l'étape 3 du [GUIDE_FIREBASE.md](./GUIDE_FIREBASE.md) :

    ```env
    # Fichier .env.local
    # Clés de configuration du projet Firebase

    VITE_FIREBASE_API_KEY="xxxxx"
    VITE_FIREBASE_AUTH_DOMAIN="xxxxx"
    VITE_FIREBASE_PROJECT_ID="xxxxx"
    VITE_FIREBASE_STORAGE_BUCKET="xxxxx"
    VITE_FIREBASE_MESSAGING_SENDER_ID="xxxxx"
    VITE_FIREBASE_APP_ID="xxxxx"
    ```

**Important :**
- Le préfixe `VITE_` est **obligatoire**. Vite n'expose aux fichiers de l'application que les variables d'environnement qui commencent par ce préfixe.
- Le fichier `.env.local` est listé dans le `.gitignore` du projet. Il ne sera donc jamais envoyé sur le dépôt Git, protégeant ainsi vos clés secrètes.

## 3. Commandes NPM Utiles

Le fichier `package.json` définit plusieurs scripts pour automatiser les tâches courantes.

### Lancer le serveur de développement

Pour démarrer l'application en mode développement, exécutez :

```bash
npm run dev
```

Cela lancera un serveur de développement local (généralement sur `http://localhost:5173`). Le serveur se recharge automatiquement à chaque modification de fichier ("Hot Module Replacement"), offrant une expérience de développement très fluide.

### Lancer les tests

Pour lancer la suite de tests (que nous ajouterons plus tard), exécutez :

```bash
npm run test
```

### Créer une version de production (Build)

Avant de déployer l'application, vous devez la "compiler". Cette commande optimise et minifie tous les fichiers (JS, CSS) pour une performance maximale en production.

```bash
npm run build
```

Le résultat sera généré dans un nouveau dossier `dist/`. C'est le contenu de ce dossier que vous téléverseriez sur un serveur web ou un service d'hébergement.

### Linter le code

Pour vérifier que le code respecte les règles de style et de qualité définies dans la configuration ESLint :

```bash
npm run lint
```

Il est recommandé d'exécuter cette commande avant de soumettre du code.

## Résumé du Lancement

En résumé, après avoir cloné le projet, les deux seules commandes que vous devez exécuter pour commencer à travailler sont :

1.  `npm install`
2.  `npm run dev` (après avoir configuré votre `.env.local`)

Votre clone fonctionnel de CV.fr sera alors accessible dans votre navigateur !