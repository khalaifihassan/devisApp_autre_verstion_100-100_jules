# ÉTAPE 7 – LANCEMENT EN LOCAL

Ce guide explique comment lancer le projet CV-Clone sur votre machine.

## 1. Installation des dépendances

Assurez-vous d'avoir [Node.js](https://nodejs.org/) (version 18 ou supérieure) et [npm](https://www.npmjs.com/) installés.

1.  Clonez le projet sur votre machine.
2.  Ouvrez un terminal à la racine du projet.
3.  Installez les dépendances avec la commande :
    ```bash
    npm install
    ```

## 2. Variables d'environnement

1.  Suivez le guide `GUIDE_FIREBASE.md` pour créer votre projet Firebase et obtenir vos clés d'API.
2.  À la racine du projet, créez un fichier `.env.local`.
3.  Ajoutez vos clés Firebase dans ce fichier, comme expliqué dans le guide.

## 3. Commandes npm

*   **Lancer le serveur de développement** :
    ```bash
    npm run dev
    ```
    Le projet sera accessible à l'adresse `http://localhost:5173`.

*   **Compiler le projet pour la production** :
    ```bash
    npm run build
    ```
    Les fichiers compilés seront générés dans le dossier `dist/`.

*   **Lancer les tests** :
    ```bash
    npm run test
    ```

## 4. Lancement du projet

Une fois les dépendances installées et les variables d'environnement configurées, lancez le serveur de développement :

```bash
npm run dev
```

Vous pouvez maintenant accéder à l'application dans votre navigateur.
