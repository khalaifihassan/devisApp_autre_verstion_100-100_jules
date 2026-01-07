# ÉTAPE 5 – GUIDE COMPLET DE CONNEXION À FIREBASE

Ce guide explique, étape par étape, comment créer et configurer un projet Firebase pour ce clone de CV.fr.

## 1. Création du Projet Firebase

1.  **Rendez-vous sur la [console Firebase](https://console.firebase.google.com/)** et connectez-vous avec votre compte Google.
2.  Cliquez sur **"Ajouter un projet"**.
3.  Donnez un nom à votre projet (ex: `cv-clone-dev`) et acceptez les conditions.
4.  Vous pouvez désactiver Google Analytics pour ce projet si vous le souhaitez (ce n'est pas nécessaire pour le développement local).
5.  Cliquez sur **"Créer un projet"**.

## 2. Activation des Services Firebase

Une fois votre projet créé, vous devez activer les trois services que nous allons utiliser.

### a. Activation de l'Authentification (Auth)

1.  Dans le menu de gauche, allez dans **"Build" > "Authentication"**.
2.  Cliquez sur **"Commencer"**.
3.  Dans l'onglet **"Méthode de connexion"**, sélectionnez **"E-mail/Mot de passe"** et activez-le.

### b. Activation de Firestore

1.  Dans le menu de gauche, allez dans **"Build" > "Firestore Database"**.
2.  Cliquez sur **"Créer une base de données"**.
3.  Choisissez de démarrer en **"Mode production"** (nous écrirons les règles de sécurité plus tard).
4.  Choisissez l'emplacement de vos serveurs (ex: `europe-west`).
5.  Cliquez sur **"Activer"**.

### c. Activation de Cloud Storage

1.  Dans le menu de gauche, allez dans **"Build" > "Storage"**.
2.  Cliquez sur **"Commencer"**.
3.  Suivez les instructions pour créer un bucket de stockage (les règles par défaut sont suffisantes pour commencer).

## 3. Récupération des Clés d'API

Pour que notre application puisse se connecter à Firebase, nous avons besoin des clés de configuration.

1.  Retournez sur la page d'accueil de votre projet Firebase.
2.  Cliquez sur l'icône **</>** (Web) pour enregistrer une nouvelle application web.
3.  Donnez un surnom à votre application (ex: "CV Clone App") et cliquez sur **"Enregistrer l'application"**.
4.  Firebase vous fournira un objet de configuration `firebaseConfig`. **Copiez cet objet**, nous en aurons besoin juste après.

## 4. Configuration du Fichier `firebase.ts`

La sécurité est primordiale. Nous ne devons jamais écrire les clés d'API directement dans le code. Nous utiliserons des variables d'environnement.

1.  **Créez un fichier `.env.local`** à la racine de votre projet.
2.  **Ajoutez-y vos clés Firebase** en les préfixant par `VITE_`, comme requis par Vite :

    ```bash
    # .env.local

    VITE_FIREBASE_API_KEY="VOTRE_API_KEY"
    VITE_FIREBASE_AUTH_DOMAIN="VOTRE_AUTH_DOMAIN"
    VITE_FIREBASE_PROJECT_ID="VOTRE_PROJECT_ID"
    VITE_FIREBASE_STORAGE_BUCKET="VOTRE_STORAGE_BUCKET"
    VITE_FIREBASE_MESSAGING_SENDER_ID="VOTRE_SENDER_ID"
    VITE_FIREBASE_APP_ID="VOTRE_APP_ID"
    ```

3.  **Créez un fichier `src/config/firebase.ts`** et configurez l'initialisation de Firebase :

    ```typescript
    // src/config/firebase.ts

    import { initializeApp } from 'firebase/app';
    import { getAuth } from 'firebase/auth';
    import { getFirestore } from 'firebase/firestore';
    import { getStorage } from 'firebase/storage';

    // Votre configuration Firebase depuis les variables d'environnement
    const firebaseConfig = {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
    };

    // Initialisation de l'application Firebase
    const app = initializeApp(firebaseConfig);

    // Export des instances des services Firebase
    export const auth = getAuth(app);
    export const db = getFirestore(app);
    export const storage = getStorage(app);
    ```

## 5. Sécurisation avec les Règles Firestore

Les règles de sécurité sont essentielles pour protéger les données des utilisateurs.

1.  Allez dans l'onglet **"Règles"** de votre base de données Firestore.
2.  Remplacez les règles par défaut par celles-ci. Ces règles garantissent qu'un utilisateur ne peut lire et écrire que ses propres CVs :

    ```
    rules_version = '2';

    service cloud.firestore {
      match /databases/{database}/documents {

        // Les utilisateurs ne peuvent lire/écrire que leur propre document utilisateur
        match /users/{userId} {
          allow read, write: if request.auth != null && request.auth.uid == userId;

          // Les utilisateurs ne peuvent lire/écrire que dans leur propre sous-collection de CVs
          match /cvs/{cvId} {
            allow read, write: if request.auth != null && request.auth.uid == userId;
          }
        }
      }
    }
    ```

## 6. Structure des Collections Firestore

Pour une organisation optimale, nous utilisons la structure suivante :

*   Une collection principale `users`.
*   Chaque document dans `users` a pour ID l'**UID** de l'utilisateur fourni par Firebase Auth.
*   À l'intérieur de chaque document utilisateur, nous créons une sous-collection `cvs` qui contiendra tous les CVs de cet utilisateur.

```
users (collection)
└── user_uid_1 (document)
    ├── name: "Alice"
    ├── email: "alice@example.com"
    └── cvs (sub-collection)
        ├── cv_id_1 (document)
        │   ├── title: "CV Développeur Web"
        │   └── content: { ... }
        └── cv_id_2 (document)
            ├── title: "CV Ingénieur Logiciel"
            └── content: { ... }
```

Cette structure est scalable et sécurisée par les règles que nous avons définies.
