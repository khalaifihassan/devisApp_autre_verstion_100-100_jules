# Configuration de Firebase pour le Clone CV.fr

Suivez ces étapes pour connecter votre application locale à votre propre instance Firebase.

## 1. Création du Projet
1. Allez sur la [Console Firebase](https://console.firebase.google.com/).
2. Cliquez sur "Ajouter un projet" et nommez-le (ex: `cv-builder-clone`).
3. (Optionnel) Désactivez Google Analytics pour un projet de test.

## 2. Activation des Services
### Authentication
1. Dans le menu de gauche, allez dans **Build > Authentication**.
2. Cliquez sur "Commencer".
3. Activez la méthode de connexion **Email/Mot de passe**.

### Firestore Database
1. Allez dans **Build > Firestore Database**.
2. Cliquez sur "Créer une base de données".
3. Choisissez le mode "Test" pour commencer (ou configurez les règles ci-dessous).
4. Choisissez une localisation proche de vous.

### Storage
1. Allez dans **Build > Storage**.
2. Cliquez sur "Commencer" et validez les étapes par défaut.

## 3. Récupération des Clés
1. Cliquez sur l'icône "Engrenage" (Paramètres du projet).
2. Dans l'onglet "Général", descendez jusqu'à "Vos applications".
3. Cliquez sur l'icône Web `</>`.
4. Enregistrez l'application et copiez l'objet `firebaseConfig`.

## 4. Configuration Locale
Créez un fichier `.env` à la racine du projet et ajoutez vos clés :

```env
VITE_FIREBASE_API_KEY=votre_cle
VITE_FIREBASE_AUTH_DOMAIN=votre_domaine
VITE_FIREBASE_PROJECT_ID=votre_id
VITE_FIREBASE_STORAGE_BUCKET=votre_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_sender_id
VITE_FIREBASE_APP_ID=votre_app_id
```

## 5. Règles de Sécurité Firestore (Recommandé)
Copiez ces règles dans l'onglet "Règles" de Firestore :

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /cvs/{cvId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
    }
  }
}
```
