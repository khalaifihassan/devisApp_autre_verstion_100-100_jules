# ÉTAPE 5 : Guide Complet de Connexion à Firebase

Ce guide vous explique pas à pas comment configurer le projet Firebase qui servira de backend à notre application.

## 1. Création du Projet Firebase

1.  **Allez sur la [console Firebase](https://console.firebase.google.com/)**. Connectez-vous avec votre compte Google.
2.  Cliquez sur **"Ajouter un projet"**.
3.  Donnez un nom à votre projet (ex: `cv-clone-project`).
4.  Désactivez Google Analytics pour ce projet si vous n'en avez pas l'utilité, puis cliquez sur **"Créer le projet"**.

## 2. Activation des Services Clés

Depuis le tableau de bord de votre nouveau projet, activez les services dont nous avons besoin.

### a. Firestore Database

1.  Dans le menu de gauche, allez dans **"Création" > "Firestore Database"**.
2.  Cliquez sur **"Créer une base de données"**.
3.  Choisissez de démarrer en **"mode test"**. **Attention**, cela permet un accès ouvert en lecture/écriture. Nous sécuriserons cela plus tard.
4.  Choisissez l'emplacement de vos serveurs (ex: `europe-west`).
5.  Cliquez sur **"Activer"**.

### b. Authentication

1.  Dans le menu de gauche, allez dans **"Création" > "Authentication"**.
2.  Cliquez sur **"Commencer"**.
3.  Dans l'onglet **"Sign-in method"**, activez le fournisseur **"E-mail/Mot de passe"**.
4.  (Optionnel) Vous pouvez également activer d'autres fournisseurs comme Google, GitHub, etc., pour offrir plus d'options de connexion.

### c. Storage

1.  Dans le menu de gauche, allez dans **"Création" > "Storage"**.
2.  Cliquez sur **"Commencer"**.
3.  Suivez les étapes en acceptant les règles de sécurité par défaut (nous les ajusterons plus tard).
4.  Choisissez l'emplacement de votre bucket, idéalement le même que pour Firestore.

## 3. Récupération des Clés d'API

1.  Retournez sur la page d'accueil de votre projet (cliquez sur la roue crantée à côté de "Présentation du projet" > "Paramètres du projet").
2.  Dans l'onglet **"Général"**, descendez jusqu'à la section **"Vos applications"**.
3.  Cliquez sur l'icône web **`</>`** pour enregistrer une nouvelle application web.
4.  Donnez-lui un surnom (ex: `cv-clone-web-app`) et cliquez sur **"Enregistrer l'application"**.
5.  Firebase vous fournira un objet de configuration `firebaseConfig`. Copiez cet objet, il contient toutes vos clés. **Ne partagez jamais ces clés publiquement**.

## 4. Configuration du Fichier `firebase.ts`

Dans notre projet React, nous allons créer un fichier pour centraliser la configuration de Firebase.

**Fichier : `src/config/firebase.ts`**
```typescript
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// IMPORTANT: Use environment variables for these keys!
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export the necessary Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

console.log("Firebase initialized successfully!");
```
**Note importante :** Les clés sont chargées depuis des variables d'environnement (`import.meta.env.VITE_...`). C'est une bonne pratique de sécurité cruciale. Nous verrons comment créer le fichier `.env.local` correspondant dans le guide de lancement.

## 5. Sécurisation avec les Règles Firestore

Les règles de sécurité sont vitales. Elles protègent vos données contre les accès non autorisés.

1.  Allez dans l'onglet **"Règles"** de votre base de données Firestore.
2.  Remplacez le contenu par les règles suivantes :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Les utilisateurs ne peuvent lire/écrire que leurs propres données
    match /users/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

**Explication de ces règles :**
- `match /users/{userId}/{allPaths=**}` : Cible n'importe quel document à n'importe quelle profondeur sous la collection `users`.
- `allow read, write: if request.auth != null && request.auth.uid == userId;` : Autorise la lecture et l'écriture uniquement si l'utilisateur est authentifié (`request.auth != null`) ET si son ID d'utilisateur (`request.auth.uid`) correspond au `userId` du document qu'il essaie d'accéder.

## 6. Structure des Collections Firestore

Une bonne structure de données est essentielle. Voici ce que nous allons utiliser :

```
users (collection)
└── {userId} (document)
    ├── email: "user@example.com"
    ├── createdAt: Timestamp
    │
    └── cvs (sub-collection)
        └── {cvId} (document)
            ├── title: "Mon CV de Développeur"
            ├── template: "moderne"
            ├── data: { ... } // Objet JSON contenant toutes les données du CV
            ├── updatedAt: Timestamp
```

- **`users`** : Une collection racine où chaque document est identifié par l'UID de l'utilisateur fourni par Firebase Auth.
- **`cvs`** : Une sous-collection à l'intérieur de chaque document utilisateur. Cela nous permet de stocker plusieurs CV par utilisateur de manière organisée.

## 7. Exemples de Code (Services)

Voici un aperçu de ce à quoi ressembleront nos fonctions dans les fichiers de service pour interagir avec Firestore.

**Fichier : `src/services/authService.ts` (simplifié)**
```typescript
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase";

export const register = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

export const login = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};
```

**Fichier : `src/services/cvService.ts` (simplifié)**
```typescript
import { collection, addDoc, getDocs, doc, getDoc } from "firebase/firestore";
import { db } from "../config/firebase";

// Get the CVs sub-collection for a specific user
const getCvsCollection = (userId) => {
  return collection(db, "users", userId, "cvs");
};

// Create a new CV for a user
export const createCv = (userId, cvData) => {
  const cvsCollection = getCvsCollection(userId);
  return addDoc(cvsCollection, cvData);
};

// Get all CVs for a user
export const getCvs = (userId) => {
  const cvsCollection = getCvsCollection(userId);
  return getDocs(cvsCollection);
};
```

Ce guide couvre l'essentiel pour démarrer avec Firebase. La combinaison d'une configuration centralisée, de règles de sécurité solides et d'une structure de données bien pensée est la base d'un backend robuste.