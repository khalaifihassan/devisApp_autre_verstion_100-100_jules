# ÉTAPE 5 – CONNEXION À FIREBASE (GUIDE COMPLET)

Ce guide explique comment configurer Firebase pour le projet CV-Clone.

## 1. Création du projet Firebase

1.  Allez sur la [console Firebase](https://console.firebase.google.com/).
2.  Cliquez sur "Ajouter un projet".
3.  Donnez un nom à votre projet (ex: `cv-clone-dev`).
4.  Désactivez Google Analytics pour ce projet (nous n'en avons pas besoin pour le développement local).
5.  Cliquez sur "Créer le projet".

## 2. Activation de Firestore, Auth et Storage

Une fois le projet créé, depuis le tableau de bord :

*   **Firestore Database** :
    1.  Allez dans la section "Firestore Database".
    2.  Cliquez sur "Créer une base de données".
    3.  Choisissez le mode **"test"** pour un accès facile en développement. **Attention : ne pas utiliser en production !**
    4.  Choisissez l'emplacement de vos serveurs (ex: `europe-west`).
    5.  Cliquez sur "Activer".

*   **Authentication** :
    1.  Allez dans la section "Authentication".
    2.  Cliquez sur "Commencer".
    3.  Dans l'onglet "Méthode de connexion", activez le fournisseur **"E-mail/Mot de passe"**.

*   **Storage** :
    1.  Allez dans la section "Storage".
    2.  Cliquez sur "Commencer".
    3.  Suivez les instructions pour créer un bucket de stockage. Utilisez les règles de sécurité par défaut pour le développement.

## 3. Récupération des clés

1.  Dans les paramètres de votre projet (icône d'engrenage en haut à gauche), allez dans "Paramètres du projet".
2.  Dans l'onglet "Général", faites défiler jusqu'à "Vos applications".
3.  Cliquez sur l'icône web (`</>`) pour créer une nouvelle application web.
4.  Donnez un nom à votre application (ex: `cv-clone-web`).
5.  Cliquez sur "Enregistrer l'application".
6.  Firebase vous fournira un objet de configuration `firebaseConfig`. Copiez cet objet.

## 4. Configuration du fichier `firebase.ts`

1.  À la racine de votre projet, créez un fichier `.env.local`.
2.  Collez les clés de l'objet `firebaseConfig` dans ce fichier, en les préfixant avec `VITE_` :

    ```
    VITE_FIREBASE_API_KEY="AIza..."
    VITE_FIREBASE_AUTH_DOMAIN="cv-clone-dev.firebaseapp.com"
    VITE_FIREBASE_PROJECT_ID="cv-clone-dev"
    VITE_FIREBASE_STORAGE_BUCKET="cv-clone-dev.appspot.com"
    VITE_FIREBASE_MESSAGING_SENDER_ID="123..."
    VITE_FIREBASE_APP_ID="1:123...:web:..."
    ```

3.  Dans `src/config/firebase.ts`, initialisez Firebase avec ces variables d'environnement :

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

    const app = initializeApp(firebaseConfig);

    export const auth = getAuth(app);
    export const db = getFirestore(app);
    export const storage = getStorage(app);
    ```

## 5. Sécurisation avec les règles Firestore

Pour la production, il faudra affiner ces règles. Pour le développement, nous autorisons la lecture et l'écriture si l'utilisateur est authentifié.

Dans la console Firebase > Firestore Database > Règles :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{documents=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 6. Connexion Auth (email/password)

Exemple d'implémentation dans `src/services/authService.ts`:

```typescript
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../config/firebase";

export const authService = {
  register: (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  },
  login: (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  },
  logout: () => {
    return signOut(auth);
  },
};
```

## 7. Sauvegarde et récupération des CV utilisateurs

### Structure des collections Firestore

```
users (collection)
└── {userId} (document)
    ├── name: "John Doe"
    ├── email: "john.doe@example.com"
    └── cvs (sub-collection)
        └── {cvId} (document)
            ├── title: "CV Développeur Full-Stack"
            ├── template: "Moderne"
            ├── data: { ... } // Objet JSON contenant les données du CV
            └── createdAt: timestamp
```

### Exemple de code (`src/services/cvService.ts`)

```typescript
import {
  collection,
  doc,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../config/firebase";

const getCvCollectionRef = (userId) => {
  return collection(db, "users", userId, "cvs");
};

export const cvService = {
  createCv: (userId, cvData) => {
    const cvsCollectionRef = getCvCollectionRef(userId);
    return addDoc(cvsCollectionRef, cvData);
  },
  getCvs: (userId) => {
    const cvsCollectionRef = getCvCollectionRef(userId);
    return getDocs(cvsCollectionRef);
  },
  updateCv: (userId, cvId, updatedData) => {
    const cvDocRef = doc(db, "users", userId, "cvs", cvId);
    return updateDoc(cvDocRef, updatedData);
  },
  deleteCv: (userId, cvId) => {
    const cvDocRef = doc(db, "users", userId, "cvs", cvId);
    return deleteDoc(cvDocRef);
  },
};
```
