# ÉTAPE 5 – GUIDE COMPLET DE CONNEXION À FIREBASE

Ce guide décrit toutes les étapes nécessaires pour créer, configurer et sécuriser un projet Firebase pour notre application de création de CV.

---

## 1. Création du Projet Firebase

1.  **Aller sur la console Firebase** : Rendez-vous sur [https://console.firebase.google.com/](https://console.firebase.google.com/) et connectez-vous avec votre compte Google.
2.  **Créer un nouveau projet** :
    - Cliquez sur "**Ajouter un projet**".
    - Donnez un nom à votre projet (ex: `cv-clone-app`).
    - Il est recommandé d'activer **Google Analytics** pour ce projet afin de collecter des métriques d'utilisation (facultatif mais utile pour une future production).
    - Acceptez les conditions et créez le projet.

---

## 2. Activation de Firestore, Auth et Storage

Depuis le tableau de bord de votre projet Firebase :

-   **Activer Firestore Database** :
    1.  Dans le menu de gauche, allez dans **Construction > Firestore Database**.
    2.  Cliquez sur "**Créer une base de données**".
    3.  Choisissez de démarrer en **mode production** (les règles de sécurité seront plus strictes par défaut).
    4.  Sélectionnez l'emplacement de vos serveurs (ex: `europe-west`).
    5.  Cliquez sur "**Activer**".

-   **Activer Firebase Authentication** :
    1.  Allez dans **Construction > Authentication**.
    2.  Cliquez sur "**Commencer**".
    3.  Dans l'onglet "**Méthode de connexion**", activez le fournisseur "**Adresse e-mail/Mot de passe**".

-   **Activer Firebase Storage** :
    1.  Allez dans **Construction > Storage**.
    2.  Cliquez sur "**Commencer**".
    3.  Suivez les instructions pour créer un bucket de stockage (les règles de sécurité par défaut sont suffisantes pour commencer).

---

## 3. Récupération des Clés d'API

1.  Sur le tableau de bord du projet, cliquez sur l'icône **Engrenage** à côté de "Présentation du projet" et sélectionnez "**Paramètres du projet**".
2.  Dans l'onglet "**Général**", faites défiler vers le bas jusqu'à la section "**Vos applications**".
3.  Cliquez sur l'icône web `</>` pour enregistrer une nouvelle application web.
4.  Donnez un surnom à l'application (ex: `CV Clone Web App`) et cliquez sur "**Enregistrer l'application**".
5.  Firebase vous fournira un objet de configuration `firebaseConfig`. Copiez cet objet, nous en aurons besoin.

---

## 4. Configuration du Fichier `firebase.ts`

1.  À la racine de votre projet, créez un fichier `.env.local`.
2.  Ajoutez-y les clés de votre objet `firebaseConfig`, en les préfixant par `VITE_` pour que Vite les expose au client :

    ```
    VITE_FIREBASE_API_KEY="AIza..."
    VITE_FIREBASE_AUTH_DOMAIN="votre-projet.firebaseapp.com"
    VITE_FIREBASE_PROJECT_ID="votre-projet"
    VITE_FIREBASE_STORAGE_BUCKET="votre-projet.appspot.com"
    VITE_FIREBASE_MESSAGING_SENDER_ID="1234567890"
    VITE_FIREBASE_APP_ID="1:12345:web:abcdef"
    ```

3.  Dans `src/config/firebase.ts`, initialisez Firebase :

    ```typescript
    import { initializeApp } from "firebase/app";
    import { getAuth } from "firebase/auth";
    import { getFirestore } from "firebase/firestore";
    import { getStorage } from "firebase/storage";

    // Configuration Firebase depuis les variables d'environnement
    const firebaseConfig = {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
    };

    // Initialiser l'application Firebase
    const app = initializeApp(firebaseConfig);

    // Exporter les services Firebase pour les utiliser dans l'application
    export const auth = getAuth(app);
    export const db = getFirestore(app);
    export const storage = getStorage(app);
    ```

---

## 5. Sécurisation avec les Règles Firestore

Les règles Firestore sont cruciales pour la sécurité. Allez dans l'onglet **Règles** de Firestore et utilisez des règles comme celles-ci pour commencer :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Les utilisateurs ne peuvent lire/écrire que leurs propres données
    match /users/{userId} {
      allow read, update, delete: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth != null;

      // Un utilisateur ne peut lire/écrire que dans sa propre sous-collection de CVs
      match /cvs/{cvId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

Ces règles assurent que :
- Un utilisateur doit être authentifié pour lire ou écrire des données.
- Un utilisateur ne peut accéder qu'à son propre document utilisateur (`/users/{userId}`).
- Un utilisateur ne peut manipuler que les CV qui lui appartiennent.

---

## 6. Structure des Collections Firestore

La structure NoSQL doit être pensée pour les requêtes que nous allons effectuer. Voici une structure simple et efficace :

```
users (collection)
└── {userId} (document)
    ├── email: "user@example.com"
    ├── name: "John Doe"
    ├── createdAt: Timestamp
    └── cvs (sub-collection)
        └── {cvId} (document)
            ├── title: "Mon CV de Développeur"
            ├── createdAt: Timestamp
            ├── updatedAt: Timestamp
            └── content: { ... } // Objet JSON contenant les données du CV
```

-   La collection principale est `users`. Chaque document est identifié par l'**UID** de l'utilisateur fourni par Firebase Auth.
-   Chaque utilisateur a une sous-collection `cvs` qui contient tous ses CVs.
-   Cette structure est scalable et sécurisée par les règles Firestore définies ci-dessus.

---

## 7. Exemple de Connexion et Sauvegarde

Voici un exemple de code pour le `src/services/authService.ts` et `src/services/cvService.ts` :

**`authService.ts`**
```typescript
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../config/firebase";

// Fonction pour l'inscription
export const register = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

// Fonction pour la connexion
export const login = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// Fonction pour la déconnexion
export const logout = () => {
  return signOut(auth);
};
```

**`cvService.ts`**
```typescript
import { collection, addDoc, getDocs, doc, setDoc } from "firebase/firestore";
import { db } from "../config/firebase";

// Sauvegarder un nouveau CV pour un utilisateur donné
export const saveCv = async (userId, cvData) => {
  const cvsCollectionRef = collection(db, "users", userId, "cvs");
  return await addDoc(cvsCollectionRef, cvData);
};

// Récupérer tous les CVs d'un utilisateur
export const getCvs = async (userId) => {
  const cvsCollectionRef = collection(db, "users", userId, "cvs");
  const snapshot = await getDocs(cvsCollectionRef);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};
```
