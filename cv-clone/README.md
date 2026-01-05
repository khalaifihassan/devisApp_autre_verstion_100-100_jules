# CV.fr Clone

Ce projet est un clone fonctionnel du site CV.fr, développé pour un usage local. Il est construit avec une architecture moderne, scalable et propre, en utilisant une stack technique définie.

## Stack Technique

- **Frontend**:
  - **Framework**: React (avec Vite)
  - **Langage**: TypeScript
  - **Styling**: Tailwind CSS
  - **Gestion d'état**: Zustand
  - **Formulaires**: React Hook Form
  - **Animations**: Framer Motion

- **Backend**:
  - **Services**: Firebase
    - **Authentification**: Firebase Auth (Email/Mot de passe)
    - **Base de données**: Firestore
    - **Stockage**: Firebase Storage

- **Fonctionnalités Clés**:
  - **Export PDF**: `jspdf` & `html2canvas`
  - **Drag & Drop**: `@dnd-kit/core` (installé, prêt à être utilisé)
  - **Internationalisation**: `i18next` (installé, prêt à être configuré)

## Structure du Projet

Le projet suit une architecture modulaire pour une meilleure maintenabilité :

- `src/components`: Composants React (UI, Layout, CV)
- `src/pages`: Composants représentant les pages de l'application.
- `src/services`: Logique de communication avec Firebase (Auth, Firestore).
- `src/store`: Stores Zustand pour la gestion de l'état global.
- `src/hooks`: Hooks React personnalisés.
- `src/types`: Définitions de types TypeScript.
- `src/config`: Configuration de Firebase.
- `src/utils`: Fonctions utilitaires.

## Lancement en Local

Suivez ces étapes pour lancer le projet sur votre machine.

### 1. Prérequis

- Node.js (v18+ recommandé)
- npm
- Un projet Firebase configuré (voir [Firebase Console](https://console.firebase.google.com/))

### 2. Installation

Clonez le projet et installez les dépendances :

```bash
npm install
```

### 3. Configuration de l'environnement

1.  Créez un fichier `.env.local` à la racine du projet.
2.  Ajoutez vos clés d'API Firebase dans ce fichier :

    ```
    VITE_FIREBASE_API_KEY="VOTRE_CLE_API"
    VITE_FIREBASE_AUTH_DOMAIN="VOTRE_AUTH_DOMAIN"
    VITE_FIREBASE_PROJECT_ID="VOTRE_PROJECT_ID"
    VITE_FIREBASE_STORAGE_BUCKET="VOTRE_STORAGE_BUCKET"
    VITE_FIREBASE_MESSAGING_SENDER_ID="VOTRE_MESSAGING_SENDER_ID"
    VITE_FIREBASE_APP_ID="VOTRE_APP_ID"
    ```

3.  Assurez-vous que le fichier `src/config/firebase.ts` charge bien ces variables (cela est déjà fait dans le code).

### 4. Démarrage

Lancez le serveur de développement :

```bash
npm run dev
```

L'application sera disponible à l'adresse `http://localhost:5173`.
