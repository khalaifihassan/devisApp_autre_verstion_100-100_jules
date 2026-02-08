# Guide Configuration Firebase

## 1. Création du Projet
1. Allez sur [Firebase Console](https://console.firebase.google.com/).
2. Cliquez sur "Ajouter un projet" et nommez-le `cv-builder-clone`.
3. Désactivez Google Analytics (optionnel).

## 2. Activation des Services
- **Authentication** : Activez la méthode "E-mail/Mot de passe".
- **Firestore** : Créez une base de données en "Mode test" (puis appliquez les règles ci-dessous).
- **Storage** : Activez le stockage pour les photos de profil.

## 3. Récupération des Clés
1. Dans les paramètres du projet, ajoutez une application Web.
2. Copiez l'objet `firebaseConfig`.
3. Créez un fichier `.env.local` à la racine du projet et collez les valeurs :
```env
VITE_FIREBASE_API_KEY=votre_clé
VITE_FIREBASE_AUTH_DOMAIN=votre_domaine
VITE_FIREBASE_PROJECT_ID=votre_id
VITE_FIREBASE_STORAGE_BUCKET=votre_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_sender_id
VITE_FIREBASE_APP_ID=votre_app_id
```

## 4. Règles Firestore (Sécurité)
```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /cvs/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;

      match /resumes/{cvId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

## 5. Structure Firestore
- `cvs/{userId}/resumes/{cvId}` : Chaque document contient l'objet complet du CV.
