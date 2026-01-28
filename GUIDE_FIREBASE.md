# ÉTAPE 5 – GUIDE COMPLET DE CONNEXION À FIREBASE

Ce guide détaille toutes les étapes nécessaires pour créer, configurer et connecter un projet Firebase à notre application de création de CV.

## 1. Création du Projet Firebase

1.  **Aller sur la console Firebase :** Rendez-vous sur [https://console.firebase.google.com/](https://console.firebase.google.com/) et connectez-vous avec votre compte Google.
2.  **Créer un projet :** Cliquez sur "Ajouter un projet".
3.  **Nommer le projet :** Donnez un nom explicite à votre projet (ex: `cv-builder-clone`).
4.  **Google Analytics :** Pour un projet de développement local, vous pouvez désactiver Google Analytics.
5.  **Valider :** Attendez que le projet soit créé.

## 2. Activation des Services Firestore, Auth et Storage

Une fois le projet créé, vous devez activer les services dont nous aurons besoin depuis le menu de gauche.

### a) Activation de Firestore (Base de données)

1.  Allez dans la section **"Firestore Database"**.
2.  Cliquez sur **"Créer une base de données"**.
3.  Choisissez le mode **"Production"** (cela garantit que la base de données est sécurisée par défaut).
4.  Sélectionnez une **région** pour vos serveurs (ex: `europe-west`).
5.  Cliquez sur **"Activer"**.

### b) Activation de Firebase Authentication

1.  Allez dans la section **"Authentication"**.
2.  Cliquez sur **"Commencer"**.
3.  Dans l'onglet **"Méthode de connexion"**, activez le fournisseur **"E-mail/Mot de passe"**.

### c) Activation de Firebase Storage

1.  Allez dans la section **"Storage"**.
2.  Cliquez sur **"Commencer"**.
3.  Suivez les instructions pour créer votre bucket de stockage (les règles par défaut sont suffisantes pour commencer).

## 3. Récupération des Clés d'API

1.  Dans la page principale de votre projet, cliquez sur l'icône **`</>`** pour ajouter une application web.
2.  Donnez un nom à votre application (ex: `cv-builder-web-app`).
3.  **Ne cochez pas** la case "Firebase Hosting".
4.  Cliquez sur "Enregistrer l'application".
5.  Firebase vous fournira un objet de configuration `firebaseConfig`. Copiez cet objet, il contient vos clés d'API.

## 4. Configuration du Fichier `firebase.ts`

1.  **Créez un fichier `.env.local`** à la racine de votre projet (ce fichier ne doit JAMAIS être partagé ou versionné).
2.  **Ajoutez vos clés** dans ce fichier en les préfixant par `VITE_` pour que Vite les reconnaisse :

    ```bash
    # .env.local
    VITE_FIREBASE_API_KEY="YOUR_API_KEY"
    VITE_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN"
    VITE_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
    VITE_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET"
    VITE_FIREBASE_MESSAGING_SENDER_ID="YOUR_MESSAGING_SENDER_ID"
    VITE_FIREBASE_APP_ID="YOUR_APP_ID"
    ```

3.  **Créez le fichier de configuration** `src/config/firebase.ts` :

    ```typescript
    // src/config/firebase.ts
    import { initializeApp } from 'firebase/app';
    import { getAuth } from 'firebase/auth';
    import { getFirestore } from 'firebase/firestore';
    import { getStorage } from 'firebase/storage';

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

    // Exporter les services Firebase
    export const auth = getAuth(app);
    export const db = getFirestore(app);
    export const storage = getStorage(app);
    ```

## 5. Sécurisation avec les Règles Firestore

Les règles de sécurité sont cruciales. Elles définissent qui a le droit de lire ou d'écrire des données.

1.  Allez dans l'onglet **"Règles"** de Firestore.
2.  Remplacez les règles par défaut par celles-ci :

    ```
    rules_version = '2';
    service cloud.firestore {
      match /databases/{database}/documents {
        // Les utilisateurs ne peuvent manipuler que leurs propres CV
        match /cvs/{userId}/{document=**} {
          allow read, write: if request.auth.uid == userId;
        }
      }
    }
    ```

    *   **Explication :** Cette règle garantit qu'un utilisateur authentifié (`request.auth.uid`) ne peut accéder qu'aux documents qui se trouvent sous son propre `userId`.

## 6. Structure des Collections Firestore

Pour une organisation optimale, nous utiliserons la structure suivante :

```
cvs/ (collection)
└── {userId}/ (document)
    ├── resumes/ (sub-collection)
    │   ├── {cvId1}/ (document)
    │   │   ├── title: "CV Développeur Full-Stack"
    │   │   ├── template: "Moderne"
    │   │   ├── data: { ... } // Objet JSON contenant les données du CV
    │   │   └── createdAt: ...
    │   └── {cvId2}/ (document)
    │       └── ...
    └── userProfile/ (document, optionnel)
        ├── name: "John Doe"
        └── ...
```

*   Cette structure est scalable et sécurisée par les règles définies ci-dessus.

## 7. Connexion, Sauvegarde et Récupération (Exemples)

Voici des exemples de fonctions que l'on pourrait trouver dans `src/services/authService.ts` et `src/services/firestoreService.ts`.

### Connexion (email/password)

```typescript
// src/services/authService.ts
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../config/firebase';

export const signUp = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

export const signIn = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};
```

### Sauvegarde d'un CV

```typescript
// src/services/firestoreService.ts
import { collection, doc, setDoc } from 'firebase/firestore';
import { db, auth } from '../config/firebase';

export const saveCv = async (cvId, cvData) => {
  const user = auth.currentUser;
  if (user) {
    const cvDocRef = doc(db, `cvs/${user.uid}/resumes`, cvId);
    await setDoc(cvDocRef, cvData, { merge: true });
  } else {
    throw new Error("Utilisateur non authentifié.");
  }
};
```
