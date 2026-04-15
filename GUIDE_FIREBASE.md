# Guide de Configuration Firebase

Pour faire fonctionner le projet localement avec la persistance cloud, suivez ces étapes :

## 1. Création du Projet
1. Allez sur [Firebase Console](https://console.firebase.google.com/).
2. Cliquez sur "Ajouter un projet" et nommez-le `cv-builder-clone`.

## 2. Activation des Services
*   **Authentication :** Activez la méthode "E-mail/Mot de passe".
*   **Firestore :** Créez une base de données en "Mode test" (ou configurez les règles fournies ci-dessous).
*   **Storage :** Activez-le pour permettre l'upload des photos de profil.

## 3. Configuration Locale
Créez un fichier `.env` à la racine du projet :
```env
VITE_FIREBASE_API_KEY=votre_cle
VITE_FIREBASE_AUTH_DOMAIN=votre_domaine
VITE_FIREBASE_PROJECT_ID=votre_id
VITE_FIREBASE_STORAGE_BUCKET=votre_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_sender_id
VITE_FIREBASE_APP_ID=votre_app_id
```

## 4. Règles Firestore (Sécurité)
```javascript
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

## 5. Structure des Données
*   Collection `cvs` (document par `userId`)
    *   Sous-collection `resumes` (document par `cvId`)
        *   Champs : `personalInfo`, `experience`, `education`, `skills`, `metadata`, etc.
