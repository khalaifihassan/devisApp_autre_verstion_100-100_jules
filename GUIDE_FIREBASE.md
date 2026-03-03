# Guide de Configuration Firebase

Suivez ces étapes pour connecter le projet à votre instance Firebase.

## 1. Création du Projet
1. Allez sur la [Console Firebase](https://console.firebase.google.com/).
2. Cliquez sur "Ajouter un projet" et nommez-le `cv-builder-clone`.
3. Désactivez Google Analytics (optionnel).

## 2. Activation des Services
- **Authentication** : Activez la méthode "Email/Mot de passe".
- **Firestore Database** :
  - Créez une base en "Mode test" (ou appliquez les règles ci-dessous).
  - Choisissez la localisation la plus proche.
- **Storage** : Activez pour permettre l'upload de photos de profil.

## 3. Récupération des Clés
1. Dans les paramètres du projet, ajoutez une application Web.
2. Copiez l'objet `firebaseConfig`.
3. Créez un fichier `.env.local` à la racine du projet et remplissez-le :

```env
VITE_FIREBASE_API_KEY=votre_cle
VITE_FIREBASE_AUTH_DOMAIN=votre_projet.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=votre_projet
VITE_FIREBASE_STORAGE_BUCKET=votre_projet.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_id
VITE_FIREBASE_APP_ID=votre_app_id
```

## 4. Sécurité (Règles Firestore)
Appliquez ces règles dans l'onglet "Rules" de Firestore :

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

## 5. Structure des données
- `cvs/{userId}/resumes/{cvId}` : Document contenant toutes les données du CV (JSON).
