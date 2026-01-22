# Étape 5 : Guide Complet de Connexion à Firebase

Ce guide vous accompagne pas à pas dans la configuration de Firebase pour le projet.

## 1. Création du Projet Firebase

1.  **Allez sur la [console Firebase](https://console.firebase.google.com/)**.
2.  Cliquez sur **"Ajouter un projet"**.
3.  Donnez un nom à votre projet (ex: `cv-builder-clone`) et acceptez les conditions.
4.  Vous pouvez désactiver Google Analytics pour ce projet si vous le souhaitez (non nécessaire pour le développement local).
5.  Cliquez sur **"Créer le projet"**.

## 2. Activation des Services Firebase

Depuis le tableau de bord de votre projet, activez les services dont nous avons besoin.

### a. Activer Firestore Database

1.  Dans le menu de gauche, cliquez sur **"Firestore Database"**.
2.  Cliquez sur le bouton **"Créer une base de données"**.
3.  Choisissez de démarrer en **"mode production"**. C'est plus sécurisé, nous ouvrirons les accès via les règles de sécurité plus tard.
4.  Choisissez l'emplacement de vos serveurs (ex: `eur3 (europe-west)`).
5.  Cliquez sur **"Activer"**.

### b. Activer Firebase Authentication

1.  Dans le menu de gauche, allez dans **"Authentication"**.
2.  Cliquez sur **"Commencer"**.
3.  Dans l'onglet **"Méthode de connexion"**, activez le fournisseur **"E-mail/Mot de passe"**.

### c. Activer Firebase Storage

1.  Dans le menu de gauche, allez dans **"Storage"**.
2.  Cliquez sur **"Commencer"**.
3.  Suivez les instructions pour créer votre bucket de stockage en mode production.

## 3. Récupération des Clés d'API

1.  Retournez sur la page d'accueil de votre projet.
2.  Cliquez sur l'icône **`</>`** (pour "Web") pour ajouter une application web à votre projet.
3.  Donnez un surnom à votre application (ex: "CV Builder Web App").
4.  Cliquez sur **"Enregistrer l'application"**.
5.  Firebase vous fournira un objet de configuration `firebaseConfig`. **Copiez cet objet**, il contient vos clés d'API.

## 4. Configuration du Fichier `firebase.ts`

1.  À la racine de votre projet, créez un fichier `.env.local`. **Ce fichier ne doit jamais être versionné (il est déjà dans `.gitignore`)**.
2.  Collez-y vos clés Firebase, en les préfixant avec `VITE_` pour que Vite puisse les lire :

    ```bash
    # .env.local

    VITE_FIREBASE_API_KEY="AIzaSy..."
    VITE_FIREBASE_AUTH_DOMAIN="votre-projet.firebaseapp.com"
    VITE_FIREBASE_PROJECT_ID="votre-projet"
    VITE_FIREBASE_STORAGE_BUCKET="votre-projet.appspot.com"
    VITE_FIREBASE_MESSAGING_SENDER_ID="1234567890"
    VITE_FIREBASE_APP_ID="1:1234567890:web:abcdef123456"
    ```

3.  Ouvrez le fichier `src/config/firebase.ts` et configurez l'initialisation de Firebase :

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

    // Exporter les services dont vous avez besoin
    export const auth = getAuth(app);
    export const db = getFirestore(app);
    export const storage = getStorage(app);
    ```

## 5. Sécurisation avec les Règles Firestore

Les règles définissent qui peut lire, écrire ou supprimer des données.

1.  Allez dans l'onglet **"Règles"** de Firestore.
2.  Remplacez les règles par défaut par celles-ci :

    ```
    rules_version = '2';

    service cloud.firestore {
      match /databases/{database}/documents {

        // Les utilisateurs ne peuvent lire/écrire que dans leur propre document
        match /users/{userId} {
          allow read, update, delete: if request.auth != null && request.auth.uid == userId;
          allow create: if request.auth != null;
        }

        // Les utilisateurs ne peuvent manipuler que leurs propres CV
        match /cvs/{userId}/resumes/{cvId} {
            allow read, write, delete: if request.auth != null && request.auth.uid == userId;
        }
      }
    }
    ```

3.  Cliquez sur **"Publier"**.

## 6. Connexion Auth (Email/Password)

Voici un exemple de code pour la connexion, à placer dans `src/services/authService.ts`.

```typescript
// src/services/authService.ts

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  UserCredential
} from 'firebase/auth';
import { auth } from '../config/firebase';

// Fonction pour l'inscription
export const signUp = (email: string, password: string): Promise<UserCredential> => {
  return createUserWithEmailAndPassword(auth, email, password);
};

// Fonction pour la connexion
export const logIn = (email: string, password: string): Promise<UserCredential> => {
  return signInWithEmailAndPassword(auth, email, password);
};

// Fonction pour la déconnexion
export const logOut = (): Promise<void> => {
  return signOut(auth);
};
```

## 7. Sauvegarde et Récupération des CV

Voici la logique de base pour le CRUD des CV, à placer dans `src/services/cvService.ts`.

### a. Structure de la Collection Firestore

Nous utiliserons une collection parente `cvs`. Chaque document de cette collection aura pour ID l'`userId` de l'utilisateur. Ce document contiendra une sous-collection de CV propres à cet utilisateur.

*   `cvs/{userId}/resumes/{cvId}`

### b. Exemple de Code

```typescript
// src/services/cvService.ts

import { collection, doc, getDoc, setDoc, DocumentData } from 'firebase/firestore';
import { db } from '../config/firebase';
import { CVData } from '../types/cv'; // Assurez-vous que ce type est défini

// Sauvegarder un CV
export const saveCV = async (userId: string, cvData: CVData): Promise<void> => {
  // Crée une référence au document du CV
  const cvRef = doc(db, 'cvs', userId, 'resumes', cvData.id);
  await setDoc(cvRef, cvData, { merge: true }); // merge: true pour ne pas écraser les champs non modifiés
};

// Récupérer un CV spécifique
export const getCV = async (userId: string, cvId: string): Promise<DocumentData | null> => {
  const cvRef = doc(db, 'cvs', userId, 'resumes', cvId);
  const cvSnap = await getDoc(cvRef);

  if (cvSnap.exists()) {
    return cvSnap.data();
  } else {
    console.error('No such document!');
    return null;
  }
};
```
