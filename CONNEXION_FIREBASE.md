# Étape 5 – Guide de Connexion à Firebase

Ce guide explique comment configurer un projet Firebase et le connecter à l'application pour utiliser Firestore, Authentication et Storage.

## 1. Création du projet Firebase

1.  **Rendez-vous sur la console Firebase** : [https://console.firebase.google.com/](https://console.firebase.google.com/)
2.  **Créez un nouveau projet** : Cliquez sur "Ajouter un projet" et suivez les instructions. Donnez-lui un nom explicite (par exemple, `cv-builder-clone`).
3.  **Désactivez Google Analytics** pour ce projet (facultatif, mais non nécessaire pour le développement local).

## 2. Activation des services Firebase

Dans le menu de gauche de la console de votre projet :

### a. Activation de Firestore

1.  Allez dans la section **"Firestore Database"**.
2.  Cliquez sur **"Créer une base de données"**.
3.  Choisissez de démarrer en **"mode production"**. Cela garantit que vos données sont sécurisées par défaut.
4.  Sélectionnez l'emplacement de vos serveurs (par exemple, `europe-west`).

### b. Activation de Firebase Authentication

1.  Allez dans la section **"Authentication"**.
2.  Cliquez sur **"Commencer"**.
3.  Dans l'onglet **"Méthode de connexion"**, activez le fournisseur **"E-mail/Mot de passe"**.

### c. Activation de Cloud Storage

1.  Allez dans la section **"Storage"**.
2.  Cliquez sur **"Commencer"**.
3.  Suivez les instructions pour créer un bucket de stockage. Les règles de sécurité par défaut sont suffisantes pour commencer.

## 3. Récupération des clés d'API

1.  Dans la console Firebase, allez dans les **"Paramètres du projet"** (icône d'engrenage en haut à gauche).
2.  Dans l'onglet **"Général"**, faites défiler vers le bas jusqu'à la section **"Vos applications"**.
3.  Cliquez sur l'icône web **`</>`** pour enregistrer une nouvelle application web.
4.  Donnez un surnom à votre application (par exemple, `CV Builder Web`).
5.  Cliquez sur **"Enregistrer l'application"**.
6.  Firebase vous fournira un objet de configuration `firebaseConfig`. Copiez ces clés.

## 4. Configuration du fichier `firebase.ts`

1.  **Créez un fichier `.env.local`** à la racine de votre projet. Ne committez jamais ce fichier sur Git !
2.  **Ajoutez vos clés d'API** dans ce fichier, en les préfixant par `VITE_` pour qu'elles soient accessibles par Vite :

    ```bash
    VITE_FIREBASE_API_KEY="YOUR_API_KEY"
    VITE_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN"
    VITE_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
    VITE_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET"
    VITE_FIREBASE_MESSAGING_SENDER_ID="YOUR_MESSAGING_SENDER_ID"
    VITE_FIREBASE_APP_ID="YOUR_APP_ID"
    ```

3.  **Créez le fichier `src/config/firebase.ts`** et configurez l'initialisation de Firebase :

    ```typescript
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

## 5. Sécurisation avec les règles Firestore

Les règles de sécurité sont cruciales pour protéger les données. Allez dans l'onglet **"Règles"** de Firestore.

**Exemple de règles :**
Ces règles garantissent que les utilisateurs ne peuvent lire et écrire que leurs propres CV.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Les utilisateurs ne peuvent accéder qu'à leur propre collection de CV
    match /users/{userId}/cvs/{cvId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 6. Connexion avec Authentication (Email/Password)

Voici un exemple d'utilisation dans un service `src/services/authService.ts` :

```typescript
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth } from '../config/firebase';

// Fonction d'inscription
export const signUp = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

// Fonction de connexion
export const signIn = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// Fonction de déconnexion
export const logOut = () => {
  return signOut(auth);
};
```

## 7. Sauvegarde et récupération des CV

### Structure des collections Firestore

```
users (collection)
└── {userId} (document)
    ├── name: "John Doe"
    ├── email: "john.doe@example.com"
    └── cvs (sub-collection)
        └── {cvId} (document)
            ├── title: "CV Développeur Full-Stack"
            ├── createdAt: Timestamp
            └── content: { ... } // Objet JSON contenant les données du CV
```

### Exemple de service `src/services/cvService.ts` :

```typescript
import { db } from '../config/firebase';
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';

// Sauvegarder un nouveau CV pour un utilisateur
export const saveCv = (userId, cvData) => {
  const cvsCollectionRef = collection(db, 'users', userId, 'cvs');
  return addDoc(cvsCollectionRef, cvData);
};

// Récupérer tous les CV d'un utilisateur
export const getCvsForUser = (userId) => {
  const cvsCollectionRef = collection(db, 'users', userId, 'cvs');
  return getDocs(cvsCollectionRef);
};
```
