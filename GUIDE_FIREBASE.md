# ÉTAPE 5 – GUIDE COMPLET DE CONNEXION À FIREBASE

Ce guide explique, étape par étape, comment configurer Firebase pour ce projet, de la création du projet à l'implémentation des fonctionnalités de base.

## 1. Création du Projet Firebase

1.  **Rendez-vous sur la [console Firebase](https://console.firebase.google.com/).**
2.  Cliquez sur **"Ajouter un projet"**.
3.  Donnez un nom à votre projet (ex: `cv-clone-project`).
4.  Acceptez les conditions et cliquez sur **"Créer un projet"**. (Vous pouvez désactiver Google Analytics pour ce projet local).
5.  Une fois le projet créé, cliquez sur l'icône **Web** (`</>`) pour enregistrer une nouvelle application web.
6.  Donnez un surnom à votre application (ex: `cv-clone-web-app`) et cliquez sur **"Enregistrer l'application"**.

## 2. Activation des Services Firebase

Depuis le menu de gauche de la console Firebase :

### a. Activation de Firebase Authentication

1.  Allez dans la section **"Authentication"**.
2.  Cliquez sur **"Commencer"**.
3.  Dans l'onglet **"Méthode de connexion"**, sélectionnez le fournisseur **"E-mail/Mot de passe"** et activez-le.

### b. Activation de Firestore Database

1.  Allez dans la section **"Firestore Database"**.
2.  Cliquez sur **"Créer une base de données"**.
3.  Choisissez de démarrer en **"mode production"** (plus sécurisé par défaut).
4.  Sélectionnez une région pour vos données (ex: `europe-west`).
5.  Cliquez sur **"Activer"**.

### c. Activation de Cloud Storage

1.  Allez dans la section **"Storage"**.
2.  Cliquez sur **"Commencer"**.
3.  Suivez les instructions pour créer un bucket de stockage (les règles de sécurité par défaut sont suffisantes pour commencer).

## 3. Récupération des Clés d'API

1.  Retournez sur la page d'accueil de votre projet Firebase.
2.  Cliquez sur l'icône d'engrenage à côté de "Présentation du projet" et sélectionnez **"Paramètres du projet"**.
3.  Dans l'onglet **"Général"**, faites défiler vers le bas jusqu'à la section **"Vos applications"**.
4.  Vous y trouverez un objet de configuration nommé `firebaseConfig`. Il contient toutes les clés nécessaires (`apiKey`, `authDomain`, etc.). **Ne partagez jamais ces clés publiquement.**

## 4. Configuration du Fichier `firebase.ts`

Dans votre projet, créez le fichier `src/config/firebase.ts` et collez-y le code suivant, en remplaçant les valeurs par celles de votre `firebaseConfig`.

**Important :** Pour sécuriser vos clés, nous utiliserons des variables d'environnement.

1.  Créez un fichier `.env.local` à la racine de votre projet.
2.  Ajoutez-y vos clés Firebase, préfixées par `VITE_` :

    ```bash
    # .env.local
    VITE_FIREBASE_API_KEY="your-api-key"
    VITE_FIREBASE_AUTH_DOMAIN="your-auth-domain"
    VITE_FIREBASE_PROJECT_ID="your-project-id"
    VITE_FIREBASE_STORAGE_BUCKET="your-storage-bucket"
    VITE_FIREBASE_MESSAGING_SENDER_ID="your-messaging-sender-id"
    VITE_FIREBASE_APP_ID="your-app-id"
    ```

3.  Utilisez ces variables dans votre fichier de configuration :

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

    // Exporter les services Firebase que nous utiliserons
    export const auth = getAuth(app);
    export const db = getFirestore(app);
    export const storage = getStorage(app);

    export default app;
    ```

## 5. Structure et Sécurisation des Données

### a. Structure des Collections Firestore

Une structure efficace et sécurisée est essentielle. Nous utiliserons une collection principale `users`. Chaque document de cette collection correspondra à un utilisateur (identifié par son UID Firebase) et contiendra ses CV dans une sous-collection.

```
users/ (collection)
|
|-- {userId}/ (document, où userId est l'UID de Firebase Auth)
|   |
|   |-- name: "John Doe"
|   |-- email: "john.doe@example.com"
|   |
|   |-- cvs/ (sous-collection)
|       |
|       |-- {cvId1}/ (document, ID auto-généré)
|       |   |
|       |   |-- title: "CV Développeur Web"
|       |   |-- createdAt: Timestamp
|       |   |-- data: { ... (toutes les données du CV) }
|       |
|       |-- {cvId2}/ (document)
|           |
|           |-- title: "CV Ingénieur Logiciel"
|           |-- ...
```

**Avantages :**
*   **Sécurité :** Il est facile de n'autoriser un utilisateur qu'à accéder à son propre document `{userId}`.
*   **Scalabilité :** Les données sont segmentées par utilisateur, les requêtes sont donc rapides et efficaces.

### b. Règles de Sécurité Firestore

Allez dans l'onglet **"Règles"** de Firestore et collez-y les règles suivantes. Elles garantissent qu'un utilisateur authentifié ne peut lire et écrire que ses propres données.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Un utilisateur ne peut accéder qu'à son propre document utilisateur
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;

      // Un utilisateur ne peut accéder qu'à la sous-collection de CV qui lui appartient
      match /cvs/{cvId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

## 6. Exemples de Code (Services)

Voici des exemples de fonctions que vous mettriez dans `src/services/authService.ts` et `src/services/cvService.ts`.

### a. Authentification (`authService.ts`)

```typescript
// src/services/authService.ts
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../config/firebase";

// ... (types pour les arguments)

export const registerUser = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

export const loginUser = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

export const logoutUser = () => {
  return signOut(auth);
};
```

### b. Gestion des CV (`cvService.ts`)

```typescript
// src/services/cvService.ts
import { collection, doc, getDocs, setDoc, addDoc } from "firebase/firestore";
import { db, auth } from "../config/firebase";

// ... (types pour les arguments)

// Obtenir l'UID de l'utilisateur courant de manière sécurisée
const getCurrentUserId = () => {
  const user = auth.currentUser;
  if (!user) throw new Error("Aucun utilisateur n'est connecté.");
  return user.uid;
};

// Récupérer tous les CV d'un utilisateur
export const getUserCvs = async () => {
  const userId = getCurrentUserId();
  const cvsCollectionRef = collection(db, `users/${userId}/cvs`);
  const querySnapshot = await getDocs(cvsCollectionRef);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Sauvegarder (créer ou mettre à jour) un CV
export const saveCv = (cvData) => {
  const userId = getCurrentUserId();
  if (cvData.id) {
    // Mettre à jour un CV existant
    const cvDocRef = doc(db, `users/${userId}/cvs/${cvData.id}`);
    return setDoc(cvDocRef, cvData, { merge: true }); // merge: true pour ne pas écraser les champs non modifiés
  } else {
    // Créer un nouveau CV
    const cvsCollectionRef = collection(db, `users/${userId}/cvs`);
    return addDoc(cvsCollectionRef, cvData);
  }
};
```
