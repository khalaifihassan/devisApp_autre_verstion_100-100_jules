# Guide de Configuration Firebase

Ce projet utilise Firebase pour l'authentification, la base de données (Firestore) et le stockage de fichiers.

## 1. Création du Projet
1. Allez sur la [Console Firebase](https://console.firebase.google.com/).
2. Cliquez sur "Ajouter un projet" et suivez les étapes.
3. Désactivez Google Analytics (optionnel pour le développement local).

## 2. Configuration des Services
- **Authentication** : Activez la méthode "E-mail/Mot de passe".
- **Firestore Database** :
  - Créez une base de données en "Mode test" (pour le dev) ou configurez les règles de sécurité ci-dessous.
  - Emplacement : Choisissez la région la plus proche de vous.
- **Storage** : Activez le stockage pour les photos de profil des CV.

## 3. Récupération des Clés
1. Dans les paramètres du projet, ajoutez une application Web.
2. Copiez l'objet `firebaseConfig`.

## 4. Configuration locale
Créez un fichier `.env` à la racine du projet :
```env
VITE_FIREBASE_API_KEY=votre_cle
VITE_FIREBASE_AUTH_DOMAIN=votre_domaine
VITE_FIREBASE_PROJECT_ID=votre_id
VITE_FIREBASE_STORAGE_BUCKET=votre_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_sender_id
VITE_FIREBASE_APP_ID=votre_app_id
```

## 5. Règles de Sécurité Firestore
```javascript
service cloud.firestore {
  match /databases/{database}/documents {
    match /cvs/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 6. Structure des Collections
- `cvs/{userId}/resumes/{cvId}` : Contient les données JSON de chaque CV.
