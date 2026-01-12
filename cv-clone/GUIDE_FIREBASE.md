# ÉTAPE 5 – GUIDE COMPLET DE CONNEXION À FIREBASE

Ce guide explique comment configurer Firebase pour le projet `cv-clone`, de la création du projet à la sécurisation des données.

## 1. Création du Projet Firebase

1.  **Allez sur la [console Firebase](https://console.firebase.google.com/)** et connectez-vous avec votre compte Google.
2.  Cliquez sur **"Ajouter un projet"**.
3.  Donnez un nom à votre projet (ex: `cv-clone-app`) et acceptez les conditions.
4.  Vous pouvez désactiver Google Analytics pour ce projet si vous le souhaitez, car il n'est pas nécessaire pour le développement local.
5.  Cliquez sur **"Créer le projet"**.

## 2. Activation des Services Firestore, Auth et Storage

Une fois le projet créé, vous serez redirigé vers le tableau de bord.

1.  Dans le menu de gauche, allez dans **"Création"** > **"Firestore Database"**.
    *   Cliquez sur **"Créer une base de données"**.
    *   Choisissez de démarrer en **"mode test"**. *Attention : nous sécuriserons cela plus tard.*
    *   Sélectionnez l'emplacement de vos serveurs (ex: `europe-west`).
    *   Cliquez sur **"Activer"**.

2.  Dans le menu de gauche, allez dans **"Création"** > **"Authentication"**.
    *   Cliquez sur **"Commencer"**.
    *   Dans l'onglet **"Fournisseurs de connexion"**, activez le fournisseur **"E-mail/Mot de passe"**.

3.  Dans le menu de gauche, allez dans **"Création"** > **"Storage"**.
    *   Cliquez sur **"Commencer"**.
    *   Suivez les étapes en gardant les règles de sécurité par défaut pour le moment.

## 3. Récupération des Clés de Configuration

1.  Sur la page d'accueil de votre projet Firebase, cliquez sur l'icône **`</>`** pour enregistrer une nouvelle application web.
2.  Donnez un surnom à votre application (ex: "CV-Clone Web App").
3.  Cliquez sur **"Enregistrer l'application"**.
4.  Firebase vous fournira un objet de configuration `firebaseConfig`. Copiez cet objet.

## 4. Configuration du Fichier `firebase.ts`

1.  À la racine de votre projet `cv-clone`, créez un fichier `.env.local`.
2.  Collez-y vos clés en les préfixant avec `VITE_` pour qu'elles soient accessibles par Vite :

    ```.env.local
    VITE_FIREBASE_API_KEY="your-api-key"
    VITE_FIREBASE_AUTH_DOMAIN="your-auth-domain"
    VITE_FIREBASE_PROJECT_ID="your-project-id"
    VITE_FIREBASE_STORAGE_BUCKET="your-storage-bucket"
    VITE_FIREBASE_MESSAGING_SENDER_ID="your-messaging-sender-id"
    VITE_FIREBASE_APP_ID="your-app-id"
    ```

3.  Créez le fichier `src/config/firebase.ts` et configurez-le comme suit :

    ```typescript
    // src/config/firebase.ts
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

    // Exporter les services dont vous avez besoin
    export const auth = getAuth(app);
    export const db = getFirestore(app);
    export const storage = getStorage(app);

    export default app;
    ```

## 5. Sécurisation avec les Règles Firestore

Les règles par défaut en mode test sont dangereuses. Remplacez-les par des règles qui n'autorisent que les utilisateurs connectés à modifier leurs propres données.

Allez dans **Firestore Database > Règles** et collez ceci :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Les utilisateurs ne peuvent lire/écrire que dans leur propre document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;

      // Les utilisateurs ne peuvent lire/écrire que dans leur propre sous-collection de CVs
      match /cvs/{cvId} {
        allow read, write, create, delete: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

## 6. Structure des Collections Firestore

Pour une organisation optimale, nous allons imbriquer les CV de chaque utilisateur dans une sous-collection de son document personnel.

```
users (collection)
|
└─── {userId} (document)
     |
     ├─── email: "user@example.com"
     ├─── name: "John Doe"
     |
     └─── cvs (sub-collection)
          |
          └─── {cvId} (document)
               |
               ├─── title: "Mon CV de Développeur"
               ├─── template: "Modern"
               └─── content: { ... } // Objet JSON contenant les données du CV
```

Cette structure garantit que les données sont bien isolées par utilisateur et facilite l'application des règles de sécurité.

## 7. Exemple de Connexion et Sauvegarde

Voici un aperçu de comment les services `authService.ts` et `cvService.ts` interagiront avec Firebase.

**Exemple d'inscription (`src/services/authService.ts`)**

```typescript
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../config/firebase";

export const registerUser = async (email, password) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // Créer un document utilisateur dans Firestore
  await setDoc(doc(db, "users", user.uid), {
    email: user.email,
  });

  return user;
};
```

**Exemple de sauvegarde de CV (`src/services/cvService.ts`)**

```typescript
import { collection, addDoc } from "firebase/firestore";
import { db } from "../config/firebase";

export const saveCv = async (userId, cvData) => {
  const cvsCollectionRef = collection(db, "users", userId, "cvs");
  const newCvDocRef = await addDoc(cvsCollectionRef, cvData);
  return newCvDocRef.id;
};
```
