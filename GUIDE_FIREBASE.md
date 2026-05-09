# Guide Configuration Firebase

Étapes pour connecter le projet à votre instance Firebase.

## 1. Création du Projet
1. Allez sur la [Console Firebase](https://console.firebase.google.com/).
2. Créez un nouveau projet "CV Builder Clone".

## 2. Activation des Services
- **Authentication** : Activez la méthode "Email/Mot de passe".
- **Firestore Database** : Créez une base en mode test (ou production avec les règles ci-dessous).
- **Storage** : Activez le stockage pour les éventuelles photos de profil.

## 3. Configuration Firestore (Règles de sécurité)
```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /cvs/{cvId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null;
    }
  }
}
```

## 4. Fichier de Configuration (`src/services/firebase.ts`)
Récupérez vos clés dans les paramètres du projet et ajoutez-les au fichier `.env`.

```typescript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};
```
