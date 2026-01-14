# CV.fr Clone - Projet de Clonage Fonctionnel

Ce projet est un clone fonctionnel du site CV.fr, conçu pour une utilisation locale. Il est bâti sur une architecture moderne, scalable et propre, en utilisant React (Vite), TypeScript, Tailwind CSS et Firebase.

## Documents d'Architecture

Avant de plonger dans le code, veuillez consulter les documents suivants qui définissent les fondations du projet :

*   [**`ANALYSE_TECHNIQUE.md`**](./ANALYSE_TECHNIQUE.md) : Analyse de la stack de CV.fr et justification de la stack cible.
*   [**`STRUCTURE_PROJET.md`**](./STRUCTURE_PROJET.md) : Description de l'arborescence du projet et des responsabilités de chaque module.
*   [**`GUIDE_FIREBASE.md`**](./GUIDE_FIREBASE.md) : Guide complet pour la configuration de Firebase.

## ÉTAPE 7 – LANCEMENT EN LOCAL

Suivez ces étapes pour installer et lancer le projet sur votre machine.

### 1. Prérequis

*   [Node.js](https://nodejs.org/) (version 18.x ou supérieure)
*   [npm](https://www.npmjs.com/) (généralement inclus avec Node.js)
*   Un compte [Firebase](https://firebase.google.com/) pour la configuration du backend.

### 2. Installation des dépendances

Clonez le dépôt si ce n'est pas déjà fait, puis installez toutes les dépendances du projet avec la commande suivante :

```bash
npm install
```

### 3. Configuration des Variables d'Environnement

Ce projet nécessite des clés d'API pour se connecter aux services Firebase.

1.  **Suivez le `GUIDE_FIREBASE.md`** pour créer votre projet Firebase et récupérer vos clés.
2.  À la racine du projet, copiez le fichier d'exemple `.env.local.example` et renommez-le en `.env.local` :

    ```bash
    cp .env.local.example .env.local
    ```

3.  Ouvrez le fichier `.env.local` et remplacez les valeurs d'exemple par vos propres clés Firebase.

    ```bash
    # .env.local
    VITE_FIREBASE_API_KEY="VOTRE_API_KEY"
    VITE_FIREBASE_AUTH_DOMAIN="VOTRE_AUTH_DOMAIN"
    VITE_FIREBASE_PROJECT_ID="VOTRE_PROJECT_ID"
    VITE_FIREBASE_STORAGE_BUCKET="VOTRE_STORAGE_BUCKET"
    VITE_FIREBASE_MESSAGING_SENDER_ID="VOTRE_MESSAGING_SENDER_ID"
    VITE_FIREBASE_APP_ID="VOTRE_APP_ID"
    ```

    **Note :** Le préfixe `VITE_` est obligatoire pour que Vite expose ces variables d'environnement au code côté client.

### 4. Lancement du Projet

Une fois les dépendances installées et les variables d'environnement configurées, vous pouvez lancer le serveur de développement local :

```bash
npm run dev
```

L'application devrait maintenant être accessible à l'adresse [http://localhost:5173](http://localhost:5173) (ou un autre port si celui-ci est déjà utilisé).
