# Clone Fonctionnel de CV.fr - Documentation Technique

## 1. Analyse Technique du Site CV.fr
Après analyse, la stack probable de CV.fr est :
- **Frontend :** React avec rendu côté serveur (Next.js) pour le SEO.
- **Backend :** Node.js avec une base de données NoSQL (MongoDB ou Firestore) pour la flexibilité des données de CV.
- **PDF :** Serveur dédié pour la génération de PDF haute fidélité (Puppeteer).
- **Hébergement :** AWS ou Google Cloud pour la scalabilité.

**Stack cible implémentée :**
- **Frontend :** React + Vite (Performance maximale, DX moderne).
- **Backend :** Firebase (Firestore pour le temps réel, Auth pour la sécurité, Storage pour les photos).
- **Style :** Tailwind CSS (Modularité et design système).

## 2. Guide de Connexion Firebase
1.  **Créer un projet :** Allez sur [Firebase Console](https://console.firebase.google.com/).
2.  **Activer Auth :** Choisissez "Email/Password" dans Authentication.
3.  **Activer Firestore :** Créez une base en mode test ou production.
4.  **Clés API :** Copiez les clés dans un fichier `.env` :
    ```
    VITE_FIREBASE_API_KEY=votre_cle
    VITE_FIREBASE_AUTH_DOMAIN=votre_projet.firebaseapp.com
    VITE_FIREBASE_PROJECT_ID=votre_projet
    ```
5.  **Sécurisation :** Utilisez les règles Firestore suivantes :
    ```
    service cloud.firestore {
      match /databases/{database}/documents {
        match /cvs/{cvId} {
          allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
          allow create: if request.auth != null;
        }
      }
    }
    ```

## 3. Structure du Projet
- `src/components/` : Composants UI atomiques et formulaires d'édition.
- `src/pages/` : Pages principales (Login, Dashboard, Editor).
- `src/services/` : Logique métier (Firebase, PDF, Auth).
- `src/store/` : Gestion d'état global avec Zustand.
- `src/templates/` : Les 7 modèles de CV modulaires.
- `src/types/` : Définitions TypeScript.

## 4. Fonctionnalités Implémentées
- Authentification complète (Inscription/Connexion).
- Mode Invité (aperçu sans compte).
- CRUD complet des CV sur Firestore.
- Duplication de CV en un clic.
- 7 Templates (Moderne, Professionnel, Minimaliste, Créatif, Étudiant, Tech, Classique).
- Personnalisation dynamique (couleurs, polices).
- Export PDF via jsPDF & html2canvas.
- Réorganisation par Drag & Drop des expériences.
