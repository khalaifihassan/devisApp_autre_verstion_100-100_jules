# Étape 5 : Guide Complet de Connexion à Firebase

Ce guide décrit la procédure complète pour configurer Firebase pour notre application de création de CV.

## 1. Création du Projet Firebase

1.  **Rendez-vous sur la [console Firebase](https://console.firebase.google.com/)**.
2.  Cliquez sur **"Ajouter un projet"**.
3.  Donnez un nom à votre projet (par exemple, `cv-builder-clone`) et acceptez les conditions.
4.  Il est recommandé d'activer Google Analytics pour ce projet afin de collecter des métriques d'utilisation, mais ce n'est pas obligatoire pour le développement.
5.  Cliquez sur **"Créer un projet"**. L'approvisionnement peut prendre quelques minutes.

## 2. Activation des Services Firestore, Auth et Storage

Une fois votre projet créé, vous serez redirigé vers le tableau de bord.

### Activation d'Authentication

1.  Dans le menu de gauche, allez dans **"Authentication"**.
2.  Cliquez sur **"Commencer"**.
3.  Dans l'onglet **"Méthode de connexion"**, sélectionnez **"E-mail/Mot de passe"** et activez-le. C'est la méthode de base que nous utiliserons.

### Activation de Firestore

1.  Dans le menu de gauche, allez dans **"Firestore Database"**.
2.  Cliquez sur **"Créer une base de données"**.
3.  Choisissez de démarrer en **"mode production"**. Cela garantit que votre base de données est sécurisée par défaut.
4.  Sélectionnez l'emplacement de vos serveurs Firestore (choisissez la région la plus proche de vos utilisateurs, par exemple `europe-west`).
5.  Cliquez sur **"Activer"**.

### Activation de Storage

1.  Dans le menu de gauche, allez dans **"Storage"**.
2.  Cliquez sur **"Commencer"**.
3.  Suivez les instructions pour configurer les règles de sécurité (les règles par défaut en mode production sont un bon point de départ).
4.  Choisissez l'emplacement de votre bucket de stockage.

## 3. Récupération des Clés d'API

1.  Sur la page d'accueil de votre projet, cliquez sur l'icône **`</>`** (Web) pour enregistrer une nouvelle application web.
2.  Donnez un surnom à votre application (ex: `cv-builder-web-app`).
3.  Cliquez sur **"Enregistrer l'application"**.
4.  Firebase vous fournira un objet de configuration `firebaseConfig`. Copiez cet objet, nous en aurons besoin à l'étape suivante.

## 4. Configuration du Fichier `firebase.ts`

Dans votre projet, créez un fichier `.env.local` à la racine pour stocker vos clés de manière sécurisée. **N'ajoutez jamais ce fichier à Git.**

**`.env.local`**
```
VITE_FIREBASE_API_KEY="YOUR_API_KEY"
VITE_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN"
VITE_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
VITE_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET"
VITE_FIREBASE_MESSAGING_SENDER_ID="YOUR_MESSAGING_SENDER_ID"
VITE_FIREBASE_APP_ID="YOUR_APP_ID"
```
*Note : Le préfixe `VITE_` est obligatoire pour que Vite expose ces variables d'environnement à votre code client.*

Créez ensuite le fichier de configuration Firebase dans `src/config/firebase.ts`.

**`src/config/firebase.ts`**
```typescript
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

// Initialisation de l'application Firebase
const app = initializeApp(firebaseConfig);

// Exportation des services Firebase pour utilisation dans l'application
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
```

## 5. Sécurisation avec les Règles Firestore

Les règles de sécurité sont cruciales. Elles s'assurent que les utilisateurs ne peuvent accéder et modifier que leurs propres données.

Allez dans l'onglet **"Règles"** de Firestore. Remplacez les règles par défaut par celles-ci :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Les utilisateurs ne peuvent lire et écrire que dans leur propre collection de CV
    match /cvs/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```
Ces règles signifient : "Pour n'importe quel document dans la collection `cvs` d'un utilisateur, autorise la lecture et l'écriture uniquement si l'utilisateur est authentifié (`request.auth != null`) et si son ID (`request.auth.uid`) correspond au `userId` du chemin du document."

## 6. Structure des Collections Firestore

Pour stocker les CV, nous utiliserons une collection de premier niveau `cvs`. Chaque document de cette collection aura pour ID l'ID de l'utilisateur (`userId`). Ce document contiendra une sous-collection `resumes`, où chaque document sera un CV.

```
cvs (collection)
|
└─── {userId} (document)
    |
    └─── resumes (subcollection)
        |
        └─── {cvId_1} (document)
        |    |-- name: "Mon CV Tech"
        |    |-- template: "Tech"
        |    `-- data: { ... } // Toutes les données du CV
        |
        └─── {cvId_2} (document)
             |-- name: "CV pour stage"
             |-- template: "Étudiant"
             `-- data: { ... }
```
Cette structure est efficace car elle permet d'interroger facilement tous les CV d'un utilisateur sans charger les données des autres.

## 7. Exemple de Sauvegarde et Récupération

Voici un exemple de ce à quoi ressembleront les fonctions dans `src/services/firestoreService.ts`.

```typescript
import { collection, doc, getDocs, setDoc } from "firebase/firestore";
import { db } from "../config/firebase";

// Sauvegarder un CV pour un utilisateur donné
export const saveCv = async (userId: string, cvId: string, cvData: any) => {
  try {
    const cvRef = doc(db, `cvs/${userId}/resumes`, cvId);
    await setDoc(cvRef, cvData, { merge: true }); // 'merge: true' pour ne pas écraser les champs non modifiés
    console.log("CV sauvegardé avec succès !");
  } catch (error) {
    console.error("Erreur lors de la sauvegarde du CV:", error);
  }
};

// Récupérer tous les CV d'un utilisateur
export const getUserCvs = async (userId: string) => {
  try {
    const cvsCollectionRef = collection(db, `cvs/${userId}/resumes`);
    const querySnapshot = await getDocs(cvsCollectionRef);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Erreur lors de la récupération des CVs:", error);
    return [];
  }
};
```
Ce guide couvre l'essentiel pour démarrer avec Firebase. La sécurité et la structure des données sont les piliers d'une application robuste.
