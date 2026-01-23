# ÉTAPE 5 – CONNEXION À FIREBASE (GUIDE COMPLET)

Ce guide explique comment configurer Firebase pour notre projet de clone de CV.fr.

## 1. Création du projet Firebase

1.  Allez sur la [console Firebase](https://console.firebase.google.com/).
2.  Cliquez sur **"Ajouter un projet"**.
3.  Donnez un nom à votre projet (ex: `cv-builder-clone`) et acceptez les conditions.
4.  Vous pouvez désactiver Google Analytics pour ce projet si vous le souhaitez, ce n'est pas nécessaire pour le développement local.
5.  Cliquez sur **"Créer le projet"**.

## 2. Activation de Firestore, Auth et Storage

Depuis le menu de gauche de votre projet Firebase :

*   **Firestore Database :**
    1.  Allez dans **"Firestore Database"**.
    2.  Cliquez sur **"Créer une base de données"**.
    3.  Choisissez de démarrer en **"mode test"** (nous sécuriserons les règles plus tard).
    4.  Sélectionnez l'emplacement de vos serveurs (ex: `europe-west`).
    5.  Cliquez sur **"Activer"**.

*   **Authentication :**
    1.  Allez dans **"Authentication"**.
    2.  Cliquez sur **"Commencer"**.
    3.  Dans l'onglet **"Méthode de connexion"**, activez le fournisseur **"E-mail/Mot de passe"**.

*   **Storage :**
    1.  Allez dans **"Storage"**.
    2.  Cliquez sur **"Commencer"**.
    3.  Suivez les instructions pour créer un bucket de stockage (les règles par défaut en mode test sont suffisantes pour démarrer).

## 3. Récupération des Clés d'API

1.  Dans la page principale de votre projet, cliquez sur l'icône **</>** (pour "Web") afin d'enregistrer une nouvelle application web.
2.  Donnez un surnom à votre application (ex: "CV Builder Web App").
3.  Cliquez sur **"Enregistrer l'application"**.
4.  Firebase vous fournira un objet de configuration `firebaseConfig`. Copiez cet objet, il contient toutes vos clés d'API.

## 4. Configuration du Fichier `firebase.ts`

1.  À la racine de votre projet, créez un fichier `.env.local`.
2.  Ajoutez-y les clés récupérées, en les préfixant par `VITE_` pour que Vite les expose au client :

    ```
    VITE_FIREBASE_API_KEY="YOUR_API_KEY"
    VITE_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN"
    VITE_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
    VITE_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET"
    VITE_FIREBASE_MESSAGING_SENDER_ID="YOUR_MESSAGING_SENDER_ID"
    VITE_FIREBASE_APP_ID="YOUR_APP_ID"
    ```

3.  Dans `src/services/firebase/`, créez un fichier `config.ts` qui initialisera Firebase :

    ```typescript
    import { initializeApp } from "firebase/app";
    import { getAuth } from "firebase/auth";
    import { getFirestore } from "firebase/firestore";
    import { getStorage } from "firebase/storage";

    const firebaseConfig = {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
    };

    // Initialiser Firebase
    const app = initializeApp(firebaseConfig);

    // Exporter les services nécessaires
    export const auth = getAuth(app);
    export const db = getFirestore(app);
    export const storage = getStorage(app);
    ```

## 5. Sécurisation avec les Règles Firestore

Les règles en mode test sont dangereuses pour une application en production. Voici un exemple de règles de base pour autoriser uniquement les utilisateurs connectés à lire et écrire leurs propres documents.

Allez dans **Firestore Database > Règles** et remplacez le contenu par :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Les utilisateurs ne peuvent manipuler que leurs propres CVs
    match /cvs/{userId}/{documents=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 6. Connexion Auth (Email/Password)

Voici un exemple de fonction d'inscription à placer dans `src/services/firebase/auth.ts`:

```typescript
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./config";

export const signUp = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};
```

## 7. Sauvegarde et Récupération des CV

*   **Structure des collections :**
    Nous utiliserons une collection principale `cvs`. Chaque document de cette collection aura pour ID l'UID de l'utilisateur (`userId`). Ce document contiendra une sous-collection `resumes`, où chaque document sera un CV.

    `cvs/{userId}/resumes/{cvId}`

*   **Exemple de sauvegarde (dans `src/services/firebase/firestore.ts`)**

    ```typescript
    import { doc, setDoc, collection, addDoc } from "firebase/firestore";
    import { db } from "./config";

    // Sauvegarde un CV complet
    export const saveCv = (userId, cvId, cvData) => {
      const cvRef = doc(db, 'cvs', userId, 'resumes', cvId);
      return setDoc(cvRef, cvData, { merge: true }); // merge: true pour ne pas écraser les champs non modifiés
    };

    // Crée un nouveau CV
    export const createNewCv = (userId, cvData) => {
        const resumesRef = collection(db, 'cvs', userId, 'resumes');
        return addDoc(resumesRef, cvData);
    }
    ```
