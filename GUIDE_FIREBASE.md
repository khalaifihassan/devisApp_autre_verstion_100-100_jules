# Étape 5 : Guide Complet de Connexion à Firebase

Ce guide explique comment configurer Firebase pour notre application, de la création du projet à l'implémentation des services d'authentification et de base de données.

## 1. Création du Projet Firebase

1.  **Allez sur la console Firebase :** [https://console.firebase.google.com/](https://console.firebase.google.com/)
2.  **Cliquez sur "Ajouter un projet".**
3.  **Nommez votre projet** (ex: `cv-builder-clone`).
4.  **Désactivez Google Analytics** pour ce projet (nous n'en avons pas besoin pour un usage local).
5.  **Cliquez sur "Créer le projet".**

## 2. Activation de Firestore, Auth et Storage

Une fois votre projet créé, depuis le menu de gauche :

### a. Activation de Firebase Authentication

1.  Allez dans la section **"Authentication"**.
2.  Cliquez sur **"Commencer"**.
3.  Dans l'onglet **"Méthode de connexion"**, activez le fournisseur **"E-mail/Mot de passe"**.

### b. Activation de Cloud Firestore

1.  Allez dans la section **"Cloud Firestore"**.
2.  Cliquez sur **"Créer une base de données"**.
3.  Choisissez de démarrer en **"mode production"** (plus sécurisé par défaut).
4.  Sélectionnez l'emplacement de vos serveurs (ex: `eur3` pour l'Europe).
5.  Cliquez sur **"Activer"**.

### c. Activation de Firebase Storage

1.  Allez dans la section **"Storage"**.
2.  Cliquez sur **"Commencer"**.
3.  Suivez les instructions en gardant les règles de sécurité par défaut (nous les affinerons plus tard).

## 3. Récupération des Clés d'API

1.  Dans la page d'accueil de votre projet, cliquez sur l'icône **`</>`** (pour "Web") afin d'enregistrer une nouvelle application web.
2.  **Donnez un nom** à votre application (ex: "CV Builder Web App").
3.  Cliquez sur **"Enregistrer l'application"**.
4.  Firebase vous fournira un objet de configuration `firebaseConfig`. Copiez-le précieusement.

## 4. Configuration du Fichier `firebase.ts`

1.  À la racine de votre projet, créez un fichier `.env.local`.
2.  Collez-y les clés récupérées, en les préfixant avec `VITE_` pour que Vite les expose au client :

    ```bash
    # .env.local
    VITE_FIREBASE_API_KEY="your-api-key"
    VITE_FIREBASE_AUTH_DOMAIN="your-auth-domain"
    VITE_FIREBASE_PROJECT_ID="your-project-id"
    VITE_FIREBASE_STORAGE_BUCKET="your-storage-bucket"
    VITE_FIREBASE_MESSAGING_SENDER_ID="your-messaging-sender-id"
    VITE_FIREBASE_APP_ID="your-app-id"
    ```

3.  Dans `src/config/firebase.ts`, initialisez Firebase :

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

    // Exporter les services dont nous avons besoin
    export const auth = getAuth(app);
    export const db = getFirestore(app);
    export const storage = getStorage(app);
    ```

## 5. Sécurisation avec les Règles Firestore

Pour s'assurer que les utilisateurs ne peuvent modifier que leurs propres CV, allez dans l'onglet **"Règles"** de Cloud Firestore et utilisez les règles suivantes :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Les utilisateurs ne peuvent lire/écrire que dans leur propre collection de CV
    match /users/{userId}/{documents=**} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

**Explication :**
*   `match /users/{userId}` : Cible la collection de n'importe quel utilisateur.
*   `allow read, write`: Autorise la lecture et l'écriture...
*   `if request.auth.uid == userId;`: ...uniquement si l'UID de l'utilisateur authentifié (`request.auth.uid`) correspond à l'ID de l'utilisateur dans le chemin du document (`userId`).

## 6. Structure des Collections Firestore

La structure de notre base de données sera simple et efficace :

*   **Collection principale :** `users`
    *   **Document :** L'UID de l'utilisateur (ex: `abcdef12345...`)
        *   **Champs du document :** `email`, `createdAt`, etc.
        *   **Sous-collection :** `cvs`
            *   **Document :** Un ID unique pour chaque CV (ex: `cv_id_1`)
                *   **Champs du document :** `title`, `template`, `data: { ... }` (un objet JSON contenant toutes les informations du CV).

Cette structure garantit que toutes les données d'un utilisateur sont regroupées sous son propre document, ce qui est idéal pour la sécurité et les requêtes.

## 7. Connexion Auth et Gestion des CV (Exemples de code)

Voici des exemples pour vos fichiers de service.

### `src/services/authService.ts`

```typescript
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth } from '../config/firebase';

export const register = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

export const login = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

export const logout = () => {
  return signOut(auth);
};
```

### `src/services/cvService.ts`

```typescript
import { collection, doc, setDoc, getDoc } from 'firebase/firestore';
import { db, auth } from '../config/firebase';

// Sauvegarde un CV pour l'utilisateur actuellement connecté
export const saveCv = async (cvId, cvData) => {
  const user = auth.currentUser;
  if (!user) throw new Error("Utilisateur non authentifié");

  const cvDocRef = doc(db, 'users', user.uid, 'cvs', cvId);
  await setDoc(cvDocRef, cvData, { merge: true }); // merge: true pour ne pas écraser les champs non modifiés
};

// Récupère un CV spécifique pour l'utilisateur connecté
export const getCv = async (cvId) => {
  const user = auth.currentUser;
  if (!user) throw new Error("Utilisateur non authentifié");

  const cvDocRef = doc(db, 'users', user.uid, 'cvs', cvId);
  const docSnap = await getDoc(cvDocRef);

  if (docSnap.exists()) {
    return docSnap.data();
  } else {
    throw new Error("Le CV n'existe pas");
  }
};
```
