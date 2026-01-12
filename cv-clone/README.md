# CV.fr Clone

Ce projet est un clone fonctionnel du site CV.fr, développé avec une architecture moderne, scalable et propre pour une utilisation en local.

## Stack Technique

-   **Frontend**: React, Vite, TypeScript, Tailwind CSS, Zustand, React Hook Form, Framer Motion
-   **Backend**: Firebase (Firestore, Auth, Storage)
-   **Autres**: i18next, @dnd-kit, jspdf, html2canvas

Pour une analyse technique plus détaillée, veuillez consulter le document `ANALYSE_TECHNIQUE.md`.

## Fonctionnalités Clés

-   [ ] **Création de Compte Utilisateur** : Inscription et connexion via Firebase Auth.
-   [ ] **Mode Invité** : Possibilité de créer un CV sans créer de compte (stockage local).
-   [ ] **Création de CV via Formulaire** : Un formulaire intuitif pour remplir les différentes sections du CV.
-   [ ] **Aperçu en Temps Réel** : Visualisation instantanée des modifications apportées au CV.
-   [ ] **Sauvegarde sur le Cloud** : Les CV sont automatiquement sauvegardés sur le compte de l'utilisateur (Firestore).
-   [ ] **Duplication de CV** : Possibilité de cloner un CV existant pour en créer une nouvelle version.
-   [ ] **Export PDF** : Téléchargement du CV finalisé au format PDF.

## Modèles de CV

Le projet implémentera les 7 modèles de CV suivants, avec la possibilité d'en ajouter de nouveaux facilement :

1.  CV Moderne
2.  CV Professionnel
3.  CV Minimaliste
4.  CV Créatif
5.  CV Étudiant
6.  CV Tech
7.  CV Classique

Chaque modèle sera modulaire, personnalisable (couleurs, polices) et exportable en PDF.

## Lancement en Local

Suivez ces étapes pour lancer le projet sur votre machine.

### 1. Prérequis

-   Node.js (version 18 ou supérieure)
-   Un compte Firebase

### 2. Installation

1.  Clonez le dépôt :
    ```bash
    git clone <URL_DU_DEPOT>
    cd cv-clone
    ```

2.  Installez les dépendances :
    ```bash
    npm install
    ```

### 3. Configuration des Variables d'Environnement

1.  Suivez le `GUIDE_FIREBASE.md` pour créer votre projet Firebase et récupérer vos clés d'API.
2.  À la racine du projet `cv-clone`, créez un fichier `.env.local`.
3.  Ajoutez-y vos clés Firebase en suivant ce modèle :

    ```
    VITE_FIREBASE_API_KEY="your-api-key"
    VITE_FIREBASE_AUTH_DOMAIN="your-auth-domain"
    VITE_FIREBASE_PROJECT_ID="your-project-id"
    VITE_FIREBASE_STORAGE_BUCKET="your-storage-bucket"
    VITE_FIREBASE_MESSAGING_SENDER_ID="your-messaging-sender-id"
    VITE_FIREBASE_APP_ID="your-app-id"
    ```

### 4. Lancement du Serveur de Développement

Une fois l'installation et la configuration terminées, lancez le serveur :

```bash
npm run dev
```

L'application sera alors accessible à l'adresse `http://localhost:5173` (ou un port similaire).
