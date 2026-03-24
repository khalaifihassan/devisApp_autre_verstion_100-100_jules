# Guide Configuration Firebase - Clone de CV.fr

Ce guide vous accompagne dans la mise en place de la partie backend (BaaS) pour le projet local.

## 1. Création du Projet Firebase

1. Rendez-vous sur la [Console Firebase](https://console.firebase.google.com/).
2. Cliquez sur "Ajouter un projet" et nommez-le : `cv-builder-clone`.
3. Désactivez Google Analytics (optionnel pour le développement local).
4. Cliquez sur "Créer le projet" et attendez la fin de l'initialisation.

## 2. Activation des Services Firebase

### Firebase Auth (Authentification)
1. Dans le menu de gauche, allez dans **Build** > **Authentication**.
2. Cliquez sur **Get Started**.
3. Dans l'onglet **Sign-in method**, choisissez **Email/Password**.
4. Activez l'option et cliquez sur **Save**.

### Firestore Database (Base de données)
1. Allez dans **Build** > **Firestore Database**.
2. Cliquez sur **Create database**.
3. Choisissez **Start in test mode** (pour le développement local).
4. Sélectionnez la région la plus proche de chez vous (ex: `europe-west1`).
5. Cliquez sur **Enable**.

### Firebase Storage (Stockage des médias)
1. Allez dans **Build** > **Storage**.
2. Cliquez sur **Get Started**.
3. Choisissez **Start in test mode**.
4. Cliquez sur **Done**.

## 3. Récupération des Clés de Configuration

1. Cliquez sur l'icône **Paramètres (roue dentée)** > **Project settings**.
2. Dans la section **Your apps**, cliquez sur l'icône **Web (</>)**.
3. Donnez un nom à l'application : `CV Builder Web`.
4. Copiez l'objet `firebaseConfig`.
5. Créez un fichier `.env.local` à la racine de votre projet et ajoutez vos clés :

```bash
VITE_FIREBASE_API_KEY=votre_api_key
VITE_FIREBASE_AUTH_DOMAIN=votre_auth_domain
VITE_FIREBASE_PROJECT_ID=votre_project_id
VITE_FIREBASE_STORAGE_BUCKET=votre_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_messaging_sender_id
VITE_FIREBASE_APP_ID=votre_app_id
```

## 4. Sécurisation (Règles Firestore)

Une fois en production (ou pour tester la sécurité), utilisez ces règles :

```javascript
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

## 5. Structure des Collections Firestore

- **`users`** : Documents identifiés par l'UID Firebase de l'utilisateur.
  - `displayName`: string
  - `email`: string
  - `photoURL`: string
- **`cvs/{userId}/resumes`** : Sous-collection contenant les CV de l'utilisateur.
  - `id`: string
  - `title`: string
  - `lastModified`: timestamp
  - `data`: map (objet complet du CV)
  - `templateId`: string
