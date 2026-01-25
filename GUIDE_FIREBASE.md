# Étape 5 : Guide Complet de Connexion à Firebase

Ce guide explique comment configurer Firebase pour notre projet de clone de CV.fr.

## 1. Création du Projet Firebase

1.  **Allez sur la [console Firebase](https://console.firebase.google.com/)**.
2.  Cliquez sur **"Ajouter un projet"**.
3.  Donnez un nom à votre projet (par exemple, `cv-builder-clone`).
4.  Désactivez Google Analytics pour ce projet (nous n'en avons pas besoin pour le moment).
5.  Cliquez sur **"Créer un projet"**.

## 2. Activation des Services

Une fois le projet créé, vous devez activer les services dont nous avons besoin.

*   **Firestore Database** :
    1.  Dans le menu de gauche, allez dans **"Firestore Database"**.
    2.  Cliquez sur **"Créer une base de données"**.
    3.  Choisissez le mode **"Production"** (nous définirons les règles de sécurité nous-mêmes).
    4.  Choisissez un emplacement pour vos données (par exemple, `europe-west`).
    5.  Cliquez sur **"Activer"**.

*   **Authentication** :
    1.  Dans le menu de gauche, allez dans **"Authentication"**.
    2.  Cliquez sur **"Commencer"**.
    3.  Dans l'onglet **"Méthode de connexion"**, sélectionnez **"E-mail/Mot de passe"** et activez-le.

*   **Storage** :
    1.  Dans le menu de gauche, allez dans **"Storage"**.
    2.  Cliquez sur **"Commencer"**.
    3.  Suivez les instructions pour créer un bucket de stockage.

## 3. Récupération des Clés d'API

1.  Retournez sur la page d'accueil de votre projet Firebase.
2.  Cliquez sur l'icône **`</>`** (pour "Web") pour ajouter une application web.
3.  Donnez un surnom à votre application (ex: "CV Builder Web App").
4.  Cliquez sur **"Enregistrer l'application"**.
5.  Firebase vous fournira un objet de configuration `firebaseConfig`. Copiez cet objet, nous en aurons besoin.

## 4. Configuration du Fichier `firebase.ts`

1.  À la racine de votre projet, créez un fichier `.env.local`.
2.  Ajoutez vos clés Firebase dans ce fichier, en les préfixant avec `VITE_` pour que Vite les reconnaisse :

    ```bash
    # .env.local
    VITE_FIREBASE_API_KEY="YOUR_API_KEY"
    VITE_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN"
    VITE_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
    VITE_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET"
    VITE_FIREBASE_MESSAGING_SENDER_ID="YOUR_MESSAGING_SENDER_ID"
    VITE_FIREBASE_APP_ID="YOUR_APP_ID"
    ```

3.  Dans `src/services/firebase.ts`, nous allons initialiser Firebase :

    ```typescript
    // src/services/firebase.ts
    import { initializeApp } from "firebase/app";
    import { getAuth } from "firebase/auth";
    import { getFirestore } from "firebase/firestore";
    import { getStorage } from "firebase/storage";

    const firebaseConfig = {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
    };

    // Initialiser Firebase
    const app = initializeApp(firebaseConfig);

    // Exporter les services dont nous avons besoin
    export const auth = getAuth(app);
    export const db = getFirestore(app);
    export const storage = getStorage(app);

    export default app;
    ```

## 5. Sécurisation avec les Règles Firestore

Les règles de sécurité sont cruciales. Allez dans l'onglet **"Règles"** de Firestore et collez ceci :

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Les utilisateurs ne peuvent lire/écrire que dans leur propre collection de CV
    match /cvs/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

*   **Explication** : Cette règle garantit qu'un utilisateur authentifié (`request.auth.uid`) ne peut accéder qu'aux documents qui se trouvent sous le chemin `/cvs/{son_propre_id}`. C'est la base de la sécurité des données multi-utilisateurs.

## 6. Structure des Collections Firestore

Pour une organisation optimale, nous utiliserons la structure suivante :

*   **Collection principale** : `cvs`
*   **Document par utilisateur** : Un document dont l'ID est l'UID de l'utilisateur (ex: `cvs/qGZ...Abc`).
*   **Sous-collection par utilisateur** : `resumes`
*   **Document par CV** : Un document pour chaque CV créé par l'utilisateur (ex: `cvs/qGZ...Abc/resumes/cv123`).

Cette structure est performante et sécurisée, car nos règles de sécurité s'y alignent parfaitement.

## 7. Exemple : Sauvegarde d'un CV

Voici à quoi ressemblerait la fonction de sauvegarde dans `src/services/firestoreService.ts` :

```typescript
// src/services/firestoreService.ts
import { doc, setDoc } from "firebase/firestore";
import { db } from "./firebase";

export const saveCv = async (userId: string, cvId: string, cvData: any) => {
  try {
    const cvRef = doc(db, `cvs/${userId}/resumes`, cvId);
    await setDoc(cvRef, cvData, { merge: true }); // merge: true pour ne pas écraser les champs non modifiés
    console.log("CV sauvegardé avec succès !");
  } catch (error) {
    console.error("Erreur de sauvegarde du CV:", error);
    throw new Error("Impossible de sauvegarder le CV.");
  }
};
```
