# Étape 5 : Guide Complet de Connexion à Firebase

Ce guide explique comment configurer Firebase pour le projet `cv-builder-clone`, de la création du projet à la sécurisation des données.

## 1. Création du Projet Firebase

1.  **Allez sur la [console Firebase](https.console.firebase.google.com/)**.
2.  Cliquez sur **"Ajouter un projet"**.
3.  Donnez un nom à votre projet (ex: `cv-builder-clone`).
4.  Désactivez Google Analytics pour ce projet si vous n'en avez pas besoin (vous pourrez l'activer plus tard).
5.  Cliquez sur **"Créer le projet"**.

## 2. Activation des Services

Depuis le tableau de bord de votre projet Firebase, activez les services suivants :

### a. Authentication
1.  Dans le menu de gauche, allez dans **"Authentication"**.
2.  Cliquez sur **"Commencer"**.
3.  Dans l'onglet **"Méthode de connexion"**, activez le fournisseur **"E-mail/Mot de passe"**.

### b. Firestore Database
1.  Dans le menu de gauche, allez dans **"Firestore Database"**.
2.  Cliquez sur **"Créer une base de données"**.
3.  Choisissez de démarrer en **"mode production"** (plus sécurisé par défaut).
4.  Choisissez l'emplacement de vos serveurs (ex: `eur3 (europe-west)`).
5.  Cliquez sur **"Activer"**.

### c. Storage
1.  Dans le menu de gauche, allez dans **"Storage"**.
2.  Cliquez sur **"Commencer"**.
3.  Suivez les étapes en gardant les règles de sécurité par défaut pour le moment.

## 3. Récupération des Clés d'API

1.  Retournez sur la page d'accueil de votre projet (icône d'engrenage > **Paramètres du projet**).
2.  Dans la section **"Vos applications"**, cliquez sur l'icône web `</>`.
3.  Donnez un nom à votre application (ex: "CV Builder Web App").
4.  N'activez PAS Firebase Hosting pour l'instant.
5.  Cliquez sur **"Enregistrer l'application"**.
6.  Firebase vous fournira un objet de configuration `firebaseConfig`. Copiez-le.

## 4. Configuration du Fichier `firebase.ts`

1.  À la racine de votre projet, créez un fichier `.env.local`.
2.  Copiez vos clés de l'objet `firebaseConfig` dans ce fichier en les préfixant par `VITE_` pour que Vite les expose au client :

    ```.env.local
    VITE_FIREBASE_API_KEY="AIzaSy..."
    VITE_FIREBASE_AUTH_DOMAIN="cv-builder-clone.firebaseapp.com"
    VITE_FIREBASE_PROJECT_ID="cv-builder-clone"
    VITE_FIREBASE_STORAGE_BUCKET="cv-builder-clone.appspot.com"
    VITE_FIREBASE_MESSAGING_SENDER_ID="..."
    VITE_FIREBASE_APP_ID="1:..."
    ```

3.  Dans `src/config/firebase.ts`, initialisez Firebase en utilisant ces variables d'environnement :

    ```typescript
    // src/config/firebase.ts
    import { initializeApp } from "firebase/app";
    import { getAuth } from "firebase/auth";
    import { getFirestore } from "firebase/firestore";
    import { getStorage } from "firebase/storage";

    // Votre configuration Firebase depuis les variables d'environnement
    const firebaseConfig = {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
    };

    // Initialisation de Firebase
    const app = initializeApp(firebaseConfig);

    // Export des services Firebase pour utilisation dans l'application
    export const auth = getAuth(app);
    export const db = getFirestore(app);
    export const storage = getStorage(app);
    ```

## 5. Sécurisation avec les Règles Firestore

Les règles définissent qui peut lire, écrire, modifier et supprimer des données.

1.  Allez dans l'onglet **Règles** de votre base de données Firestore.
2.  Remplacez les règles par défaut par celles-ci :

    ```firestore.rules
    rules_version = '2';
    service cloud.firestore {
      match /databases/{database}/documents {
        // Les utilisateurs ne peuvent manipuler que leurs propres CV
        match /cvs/{userId}/{document=**} {
          allow read, write: if request.auth != null && request.auth.uid == userId;
        }
      }
    }
    ```

    - **Explication** : Cette règle n'autorise la lecture (`read`) et l'écriture (`write`) de documents dans la collection `cvs` que si l'utilisateur est authentifié (`request.auth != null`) et si son `uid` correspond au `{userId}` du chemin du document. En clair, **un utilisateur ne peut accéder qu'à son propre dossier.**

## 6. Structure des Collections Firestore

Pour stocker les CV, nous utiliserons la structure suivante :

- **Collection principale** : `cvs`
  - **Document** : L'ID de l'utilisateur (`userId`). Chaque utilisateur a un document qui porte son ID.
    - **Sous-collection** : `resumes`
      - **Document** : Un ID unique pour chaque CV (`cvId`). Contient les données du CV (titre, contenu JSON, métadonnées).

**Exemple de chemin** : `/cvs/qG5r...tXyZ2/resumes/uniqueCvId123`

Cette structure est performante car elle segmente les données par utilisateur dès la racine.

## 7. Connexion et Sauvegarde (Exemples de Code)

Voici comment utiliser les services configurés dans `src/services/`.

### Authentification (`src/services/authService.ts`)

```typescript
import { auth } from '../config/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';

// Inscription
export const signUp = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

// Connexion
export const signIn = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// Déconnexion
export const logOut = () => {
  return signOut(auth);
};
```

### Sauvegarde de CV (`src/services/firestoreService.ts`)

```typescript
import { db } from '../config/firebase';
import { collection, doc, setDoc, getDoc } from 'firebase/firestore';

// Sauvegarder un CV
export const saveCv = async (userId, cvId, cvData) => {
  const cvRef = doc(db, 'cvs', userId, 'resumes', cvId);
  await setDoc(cvRef, cvData, { merge: true }); // merge: true pour ne pas écraser les champs non modifiés
};

// Récupérer un CV
export const getCv = async (userId, cvId) => {
  const cvRef = doc(db, 'cvs', userId, 'resumes', cvId);
  const cvSnap = await getDoc(cvRef);
  return cvSnap.exists() ? cvSnap.data() : null;
};
```
