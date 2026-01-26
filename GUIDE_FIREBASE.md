# ÉTAPE 5 : GUIDE DE CONNEXION À FIREBASE

Ce guide explique comment configurer Firebase pour notre application, de la création du projet à la sécurisation des données.

## 1. Création du projet Firebase

1.  **Allez sur la [console Firebase](https://console.firebase.google.com/)** et connectez-vous avec votre compte Google.
2.  Cliquez sur **"Ajouter un projet"**.
3.  Donnez un nom à votre projet (ex: `cv-builder-clone`) et acceptez les conditions.
4.  Vous pouvez désactiver Google Analytics pour ce projet si vous le souhaitez (ce n'est pas nécessaire pour le développement).
5.  Cliquez sur **"Créer un projet"**.

## 2. Activation des services

Une fois votre projet créé, vous devez activer les services dont nous avons besoin.

1.  Dans le menu de gauche, cliquez sur **"Build"**.
2.  **Firestore Database** :
    -   Cliquez sur **"Firestore Database"** puis sur **"Créer une base de données"**.
    -   Choisissez de démarrer en **mode production** (plus sécurisé).
    -   Sélectionnez l'emplacement de vos serveurs (ex: `europe-west`).
    -   Cliquez sur **"Activer"**.
3.  **Authentication** :
    -   Cliquez sur **"Authentication"** puis sur **"Commencer"**.
    -   Dans l'onglet **"Méthode de connexion"**, activez le fournisseur **"E-mail/Mot de passe"**.
4.  **Storage** :
    -   Cliquez sur **"Storage"** puis sur **"Commencer"**.
    -   Suivez les étapes en gardant les règles de sécurité par défaut (nous les modifierons plus tard).

## 3. Récupération des clés d'API

1.  Retournez sur la page d'accueil de votre projet Firebase.
2.  Cliquez sur l'icône **`</>`** (pour "Web") afin de créer une nouvelle application web.
3.  Donnez un nom à votre application (ex: `cv-builder-web`).
4.  Cliquez sur **"Enregistrer l'application"**.
5.  Firebase vous affichera un objet `firebaseConfig`. **Copiez ces clés**, nous allons les utiliser immédiatement.

## 4. Configuration du fichier `firebase.ts`

1.  À la racine de votre projet, créez un fichier `.env.local`.
2.  Collez vos clés d'API dans ce fichier en les préfixant par `VITE_` (c'est une exigence de Vite pour exposer les variables d'environnement au client) :

    ```.env.local
    VITE_FIREBASE_API_KEY="AIzaSy..."
    VITE_FIREBASE_AUTH_DOMAIN="cv-builder-clone.firebaseapp.com"
    VITE_FIREBASE_PROJECT_ID="cv-builder-clone"
    VITE_FIREBASE_STORAGE_BUCKET="cv-builder-clone.appspot.com"
    VITE_FIREBASE_MESSAGING_SENDER_ID="..."
    VITE_FIREBASE_APP_ID="..."
    ```

3.  Dans le dossier `src/config/`, créez un fichier `firebase.ts` :

    ```typescript
    // src/config/firebase.ts
    import { initializeApp } from "firebase/app";
    import { getAuth } from "firebase/auth";
    import { getFirestore } from "firebase/firestore";
    import { getStorage } from "firebase/storage";

    // Votre configuration Firebase, chargée depuis les variables d'environnement
    const firebaseConfig = {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
    };

    // Initialisation de l'application Firebase
    const app = initializeApp(firebaseConfig);

    // Export des services Firebase que nous utiliserons dans l'application
    export const auth = getAuth(app);
    export const db = getFirestore(app);
    export const storage = getStorage(app);

    export default app;
    ```

## 5. Sécurisation avec les règles Firestore

Les règles de sécurité sont cruciales. Elles protègent votre base de données contre les accès non autorisés.

1.  Allez dans l'onglet **"Règles"** de votre base de données Firestore.
2.  Remplacez les règles par défaut par celles-ci :

    ```
    rules_version = '2';
    service cloud.firestore {
      match /databases/{database}/documents {
        // Les utilisateurs ne peuvent lire/écrire que dans leur propre collection de CV
        match /cvs/{userId}/{document=**} {
          allow read, write: if request.auth != null && request.auth.uid == userId;
        }
      }
    }
    ```

    -   **Explication** : Cette règle n'autorise un utilisateur (`request.auth.uid`) à lire ou écrire des documents que si son ID correspond au `userId` présent dans le chemin du document. Autrement dit, **un utilisateur ne peut manipuler que ses propres CV**.

## 6. Structure des collections Firestore

Pour que ces règles fonctionnent, nous devons organiser nos données de cette manière :

-   Une collection principale nommée `cvs`.
-   Chaque document de cette collection aura pour ID l'**ID de l'utilisateur (userId)**.
-   Chaque document `userId` contiendra une sous-collection nommée `resumes`.
-   Chaque document dans `resumes` sera un CV spécifique.

**Exemple de chemin :** `/cvs/USER_ID_123/resumes/CV_ID_ABC`

Cette structure est non seulement sécurisée mais aussi performante, car elle permet d'interroger facilement tous les CV d'un utilisateur donné.
