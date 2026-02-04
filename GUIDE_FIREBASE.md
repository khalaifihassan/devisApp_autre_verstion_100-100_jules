# Guide de Connexion Firebase

Ce document détaille les étapes pour configurer le backend Firebase du projet.

## 1. Création du Projet
1. Allez sur la [Console Firebase](https://console.firebase.google.com/).
2. Cliquez sur "Ajouter un projet" et nommez-le `cv-builder-clone`.
3. Désactivez Google Analytics (optionnel pour le local).

## 2. Activation des Services

### Authentication
- Allez dans **Authentification** > **Get Started**.
- Activez le mode **E-mail/Mot de passe**.

### Firestore Database
- Allez dans **Firestore Database** > **Créer une base de données**.
- Choisissez "Démarrer en mode test" (pour le développement) ou "mode production".
- Sélectionnez une région proche de vous.

### Storage
- Allez dans **Storage** > **Get Started**.
- Suivez les étapes par défaut.

## 3. Récupération des Clés
1. Cliquez sur l'icône Roue dentée > **Paramètres du projet**.
2. Dans la section "Vos applications", cliquez sur l'icône `</>` (Web).
3. Enregistrez l'app (ex: `cv-builder-web`).
4. Copiez l'objet `firebaseConfig`.

## 4. Configuration Locale
Créez un fichier `.env.local` à la racine du projet :

```env
VITE_FIREBASE_API_KEY=votre_clé
VITE_FIREBASE_AUTH_DOMAIN=votre_projet.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=votre_projet
VITE_FIREBASE_STORAGE_BUCKET=votre_projet.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_id
VITE_FIREBASE_APP_ID=votre_app_id
```

## 5. Règles de Sécurité Firestore (Recommandées)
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

## 6. Structure des Collections
- `cvs/{userId}/resumes/{cvId}`
  - `title`: string
  - `lastModified`: timestamp
  - `data`: object (données complètes du CV)
  - `templateId`: string
