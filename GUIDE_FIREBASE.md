# Guide Complet d'Intégration Firebase

Ce guide explique comment configurer Firebase pour notre projet CV Builder, y compris l'authentification, la base de données Firestore et le stockage de fichiers.

## Étape 1 : Création du Projet Firebase

1.  **Aller sur la console Firebase :** Rendez-vous sur [https://console.firebase.google.com/](https://console.firebase.google.com/) et connectez-vous avec votre compte Google.
2.  **Créer un projet :**
    *   Cliquez sur "**Ajouter un projet**".
    *   Donnez-lui un nom (ex: `cv-builder-clone`).
    *   Désactivez Google Analytics pour ce projet (nous n'en avons pas besoin pour le moment).
    *   Cliquez sur "**Créer le projet**".

## Étape 2 : Activation des Services

Depuis le tableau de bord de votre projet Firebase, activez les services dont nous aurons besoin.

### a. Activer Firebase Authentication

1.  Dans le menu de gauche, allez dans **Développement > Authentication**.
2.  Cliquez sur "**Commencer**".
3.  Dans l'onglet "**Fournisseurs de connexion**", sélectionnez "**E-mail/Mot de passe**".
4.  Activez-le et cliquez sur "**Enregistrer**". C'est tout !

### b. Activer Firestore Database

1.  Dans le menu de gauche, allez dans **Développement > Firestore Database**.
2.  Cliquez sur "**Créer une base de données**".
3.  Choisissez de démarrer en **mode production**. Cela garantit que votre base de données est sécurisée par défaut.
4.  Sélectionnez l'emplacement de vos serveurs (choisissez une région proche de vos utilisateurs, ex: `europe-west`).
5.  Cliquez sur "**Activer**".

### c. Activer Firebase Storage

1.  Dans le menu de gauche, allez dans **Développement > Storage**.
2.  Cliquez sur "**Commencer**".
3.  Suivez les instructions pour le mode de sécurité (les règles par défaut sont suffisantes pour commencer).
4.  Choisissez l'emplacement (prenez le même que pour Firestore).

## Étape 3 : Récupération des Clés d'API

1.  Retournez sur la page d'accueil de votre projet Firebase (cliquez sur la roue crantée à côté de "Vue d'ensemble du projet" > **Paramètres du projet**).
2.  Dans l'onglet "**Général**", descendez jusqu'à la section "**Vos applications**".
3.  Cliquez sur l'icône web `</>` pour enregistrer une nouvelle application web.
4.  Donnez un surnom à votre application (ex: `CV Builder Web App`).
5.  Cliquez sur "**Enregistrer l'application**".
6.  Firebase vous affichera un objet de configuration `firebaseConfig`. **Copiez cet objet**, nous en aurons besoin.

## Étape 4 : Configuration du Fichier `firebase.ts`

1.  **Installer le SDK Firebase :**
    ```bash
    npm install firebase
    ```

2.  **Créer le fichier de configuration :**
    Dans votre projet, créez le fichier `src/config/firebase.ts`.

3.  **Stocker les clés dans `.env.local` (Très important !) :**
    Ne collez **JAMAIS** vos clés directement dans le code. Créez un fichier `.env.local` à la racine de votre projet et ajoutez-y les clés de l'objet `firebaseConfig` en les préfixant par `VITE_` (c'est une exigence de Vite pour les exposer au client).

    ```.env.local
    VITE_FIREBASE_API_KEY="AIzaSy..."
    VITE_FIREBASE_AUTH_DOMAIN="cv-builder-clone.firebaseapp.com"
    VITE_FIREBASE_PROJECT_ID="cv-builder-clone"
    VITE_FIREBASE_STORAGE_BUCKET="cv-builder-clone.appspot.com"
    VITE_FIREBASE_MESSAGING_SENDER_ID="1234567890"
    VITE_FIREBASE_APP_ID="1:12345:web:abcdef"
    ```

4.  **Compléter le fichier `firebase.ts` :**
    Ce fichier lira les variables d'environnement et initialisera Firebase.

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

    // Initialiser Firebase
    const app = initializeApp(firebaseConfig);

    // Exporter les instances des services pour les utiliser dans l'application
    export const auth = getAuth(app);
    export const db = getFirestore(app);
    export const storage = getStorage(app);

    export default app;
    ```

## Étape 5 : Sécurisation avec les Règles Firestore

Les règles définissent qui peut lire ou écrire dans votre base de données. C'est la pierre angulaire de la sécurité de votre application.

1.  Allez dans l'onglet **Firestore Database > Règles**.
2.  Remplacez les règles par défaut par celles-ci :

    ```
    rules_version = '2';
    service cloud.firestore {
      match /databases/{database}/documents {

        // Les utilisateurs ne peuvent manipuler que leurs propres CVs
        // {userId} doit correspondre à l'UID de l'utilisateur authentifié
        match /cvs/{userId}/resumes/{cvId} {
          allow read, write: if request.auth != null && request.auth.uid == userId;
        }

        // Ajoutez d'autres règles ici (ex: profils utilisateurs)
        // match /users/{userId} {
        //   allow read: if true;
        //   allow write: if request.auth != null && request.auth.uid == userId;
        // }
      }
    }
    ```

3.  Cliquez sur **Publier**. Ces règles garantissent qu'un utilisateur authentifié ne peut accéder qu'aux documents qui se trouvent sous son propre `userId`.

## Étape 6 : Connexion et Sauvegarde (Exemples de Code)

Voici comment vous utiliserez Firebase dans la couche de services (`src/services/`).

### a. `authService.ts` (Exemple)

```typescript
// src/services/authService.ts

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../config/firebase";

// Inscription
export const signUp = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

// Connexion
export const logIn = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// Déconnexion
export const logOut = () => {
  return signOut(auth);
};
```

### b. `firestoreService.ts` (Exemple)

```typescript
// src/services/firestoreService.ts

import { doc, setDoc, getDoc, collection } from "firebase/firestore";
import { db } from "../config/firebase";

// Sauvegarder un CV pour un utilisateur donné
export const saveCvForUser = (userId, cvId, cvData) => {
  const cvRef = doc(db, `cvs/${userId}/resumes/${cvId}`);
  return setDoc(cvRef, cvData, { merge: true }); // merge: true pour ne pas écraser les champs non modifiés
};

// Récupérer un CV spécifique
export const getCvForUser = (userId, cvId) => {
  const cvRef = doc(db, `cvs/${userId}/resumes/${cvId}`);
  return getDoc(cvRef);
};

// Obtenir la référence à la collection de CVs d'un utilisateur
export const getCvsCollectionForUser = (userId) => {
    return collection(db, `cvs/${userId}/resumes`);
}
```

## Étape 7 : Structure des Collections Firestore

Pour que nos règles de sécurité fonctionnent, nous devons adopter une structure de données claire dans Firestore.

*   Nous aurons une collection de premier niveau nommée `cvs`.
*   Chaque document dans cette collection aura pour ID l'**UID de l'utilisateur** (`userId`).
*   Chaque document utilisateur contiendra une sous-collection nommée `resumes`.
*   Chaque document dans `resumes` sera un CV individuel, avec un ID unique (`cvId`).

Visuellement, cela ressemble à :

```
cvs (collection)
└── user_abc123 (document)
    └── resumes (sous-collection)
        ├── cv_xyz789 (document)
        │   ├── title: "CV Développeur Web"
        │   └── content: { ... }
        └── cv_pqr456 (document)
            ├── title: "CV Ingénieur Logiciel"
            └── content: { ... }
```
Cette structure est scalable et sécurisée, car la règle `match /cvs/{userId}` s'appliquera parfaitement.
