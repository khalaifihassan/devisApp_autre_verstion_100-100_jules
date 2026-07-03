# Guide de Configuration Firebase

Ce document explique comment configurer Firebase pour le projet CV Builder.

## 1. Création du Projet
1. Allez sur la [Console Firebase](https://console.firebase.google.com/).
2. Cliquez sur "Ajouter un projet" et nommez-le `cv-builder-clone`.
3. Désactivez Google Analytics (optionnel) et créez le projet.

## 2. Configuration de l'Authentification
1. Dans le menu de gauche, allez dans **Build > Authentication**.
2. Cliquez sur "Get Started".
3. Activez la méthode **Email/Password**.

## 3. Configuration de Firestore Database
1. Allez dans **Build > Firestore Database**.
2. Cliquez sur "Create database".
3. Choisissez "Start in test mode" pour le développement initial (attention à sécuriser plus tard).
4. Sélectionnez une région proche de vos utilisateurs.

### Règles de sécurité recommandées :
```javascript
service cloud.firestore {
  match /databases/{database}/documents {
    match /cvs/{cvId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null;
    }
  }
}
```

## 4. Configuration du Stockage (Storage)
1. Allez dans **Build > Storage**.
2. Cliquez sur "Get Started" et suivez les étapes par défaut.

## 5. Récupération des Clés de Configuration
1. Allez dans les paramètres du projet (roue dentée en haut à gauche).
2. Sous "Your apps", cliquez sur l'icône Web `</>`.
3. Enregistrez l'application (ex: `cv-builder-web`).
4. Copiez l'objet `firebaseConfig`.

## 6. Fichier `.env`
Créez un fichier `.env` à la racine du projet et ajoutez vos clés :
```env
VITE_FIREBASE_API_KEY=votre_api_key
VITE_FIREBASE_AUTH_DOMAIN=votre_auth_domain
VITE_FIREBASE_PROJECT_ID=votre_project_id
VITE_FIREBASE_STORAGE_BUCKET=votre_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_sender_id
VITE_FIREBASE_APP_ID=votre_app_id
```
