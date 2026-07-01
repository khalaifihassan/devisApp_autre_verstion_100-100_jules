# Guide de Configuration Firebase - Clone CV.fr

Ce guide explique comment configurer Firebase pour faire fonctionner le clone de CV.fr.

## 1. Création du Projet
1. Allez sur la [Console Firebase](https://console.firebase.google.com/).
2. Cliquez sur "Ajouter un projet" et nommez-le `cv-builder-clone`.
3. Désactivez Google Analytics (optionnel pour le développement local).

## 2. Activation des Services

### Authentication
- Allez dans **Authentification** > **Get Started**.
- Activez la méthode **E-mail/Mot de passe**.

### Cloud Firestore
- Allez dans **Firestore Database** > **Créer une base de données**.
- Choisissez **Démarrer en mode test** (pour le développement) ou **mode production**.
- Choisissez la localisation de votre choix (ex: `europe-west`).

### Cloud Storage
- Allez dans **Storage** > **Get Started**.
- Choisissez **Démarrer en mode test**.

## 3. Récupération des Clés de Configuration
1. Dans les paramètres du projet (roue crantée), allez dans l'onglet **Général**.
2. Dans la section "Vos applications", cliquez sur l'icône web `</>`.
3. Enregistrez l'application (ex: `CV Builder Web`).
4. Copiez l'objet `firebaseConfig`.

## 4. Configuration Locale
Créez un fichier `.env.local` à la racine du projet et remplissez-le :

```env
VITE_FIREBASE_API_KEY=votre_api_key
VITE_FIREBASE_AUTH_DOMAIN=votre_auth_domain
VITE_FIREBASE_PROJECT_ID=votre_project_id
VITE_FIREBASE_STORAGE_BUCKET=votre_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_sender_id
VITE_FIREBASE_APP_ID=votre_app_id
```

## 5. Structure des Collections Firestore

### `users`
- `uid`: string (ID Firebase Auth)
- `email`: string
- `createdAt`: timestamp

### `cvs`
- `id`: string (UUID)
- `userId`: string (référence à l'utilisateur)
- `title`: string
- `personalInfo`: object
- `experience`: array
- `education`: array
- `skills`: array
- `theme`: object (templateId, primaryColor, etc.)
- `updatedAt`: timestamp
