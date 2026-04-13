# Guide de Configuration Firebase

Ce guide explique comment configurer Firebase pour le projet CV Builder.

## 1. Création du Projet
1. Allez sur la [Console Firebase](https://console.firebase.google.com/).
2. Cliquez sur "Ajouter un projet" et nommez-le `cv-builder-clone`.
3. Désactivez Google Analytics (optionnel).

## 2. Activation des Services

### Authentification
1. Dans le menu de gauche, allez dans **Build > Authentication**.
2. Cliquez sur "Get Started".
3. Activez la méthode **Email/Password**.

### Firestore Database
1. Allez dans **Build > Firestore Database**.
2. Cliquez sur "Create database".
3. Choisissez "Start in test mode" (pour le développement) ou configurez les règles ci-dessous.
4. Choisissez une région proche de vos utilisateurs.

### Storage
1. Allez dans **Build > Storage**.
2. Cliquez sur "Get Started" et suivez les étapes par défaut.

## 3. Configuration Firestore

### Structure des Collections
```text
cvs/
  {userId}/
    resumes/
      {cvId}/
        - id: string
        - title: string
        - template: string
        - lastModified: timestamp
        - data: {
            personalInfo: {...},
            experience: [...],
            education: [...],
            skills: [...],
            ...
          }
```

### Règles de Sécurité (Firestore)
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /cvs/{userId}/resumes/{cvId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 4. Intégration dans le code
Copiez vos clés API depuis les paramètres du projet Firebase et créez un fichier `.env` à la racine :

```env
VITE_FIREBASE_API_KEY=votre_cle
VITE_FIREBASE_AUTH_DOMAIN=votre_domaine
VITE_FIREBASE_PROJECT_ID=votre_id
VITE_FIREBASE_STORAGE_BUCKET=votre_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_sender_id
VITE_FIREBASE_APP_ID=votre_app_id
```
