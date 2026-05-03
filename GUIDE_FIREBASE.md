# Guide de Configuration Firebase

## 1. Création du Projet
1. Allez sur la [Console Firebase](https://console.firebase.google.com/).
2. "Ajouter un projet" -> Nom : `cv-builder-clone`.
3. Désactivez Google Analytics (optionnel).

## 2. Configuration des Services
### Authentication
- Allez dans "Authentication" -> "Get Started".
- Activez la méthode "E-mail/Mot de passe".

### Firestore Database
- Allez dans "Firestore Database" -> "Create Database".
- Choisissez le mode "Test" pour le développement initial.
- Choisissez une région proche (ex: `europe-west`).

### Storage
- Allez dans "Storage" -> "Get Started".
- Acceptez les règles par défaut.

## 3. Récupération des Clés
- Allez dans "Project Settings" (la roue dentée).
- Dans "General", descendez jusqu'à "Your apps".
- Cliquez sur l'icône Web `</>`.
- Enregistrez l'app et copiez l'objet `firebaseConfig`.

## 4. Installation locale
Créez un fichier `.env` à la racine du projet :
```env
VITE_FIREBASE_API_KEY=votre_cle
VITE_FIREBASE_AUTH_DOMAIN=votre-projet.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=votre-projet
VITE_FIREBASE_STORAGE_BUCKET=votre-projet.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_id
VITE_FIREBASE_APP_ID=votre_app_id
```
