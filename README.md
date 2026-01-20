# Clone Fonctionnel de CV.fr

Ce projet vise à créer un clone fonctionnel du site CV.fr, une application SaaS permettant de créer, gérer et exporter des CVs professionnels. L'objectif est de développer une application robuste, scalable et maintenable avec une stack technique moderne, pour un usage local.

## Table des matières

1.  [Analyse Technique du site CV.fr](#étape-1--analyse-technique-du-site-cvfr)
2.  [Stack Technique Cible](#étape-2--stack-technique-à-utiliser-obligatoire)
3.  [Modèles de CV](#étape-3--modèles-de-cv-minimum-7)
4.  [Structure du Projet](#étape-4--structure-du-projet)
5.  [Guide de Connexion à Firebase](#étape-5--connexion-à-firebase-guide-complet)
6.  [Fonctionnalités Clés](#étape-6--fonctionnalités-clés)
7.  [Lancement en Local](#étape-7--lancement-en-local)

---

## Étape 1 – Analyse Technique du site CV.fr

### Stack probable de CV.fr

-   **Frontend** : Très probablement **React** ou **Vue.js**. L'interface est très réactive, avec des mises à jour en temps réel lors de l'édition du CV, ce qui est caractéristique des Single Page Applications (SPA). La complexité des interactions (drag & drop, formulaires dynamiques) plaide pour un framework JavaScript moderne. Le SEO n'étant pas la priorité pour les pages "applicatives" (une fois connecté), le rendu côté client est un choix logique.

-   **Backend** : Une architecture **microservices** ou **serverless** (type AWS Lambda ou Google Cloud Functions) est probable. Cela permet de gérer séparément les différentes fonctionnalités (authentification, gestion des CVs, export PDF). Un backend plus traditionnel avec **Node.js** (framework Express ou NestJS) est aussi une possibilité. Pour la base de données, une solution NoSQL comme **MongoDB** ou **Firestore** est idéale pour stocker des CVs sous forme de documents JSON, dont la structure peut varier.

-   **Hébergement** : Des plateformes comme **Vercel**, **Netlify** (pour le frontend) ou des fournisseurs cloud comme **AWS**, **Google Cloud Platform** (pour le backend et la base de données) sont des choix courants pour ce type d'application, offrant scalabilité et facilité de déploiement.

-   **CMS** : Peu probable qu'un CMS traditionnel (type WordPress) soit utilisé pour la partie applicative. Un **Headless CMS** (comme Strapi ou Contentful) pourrait être utilisé pour gérer le contenu marketing (landing page, blog), mais pas pour le cœur de l'application.

### Stack Cible Proposée (supérieure)

La stack imposée pour ce projet est non seulement équivalente, mais sur certains points supérieure pour un développement moderne et rapide :

-   **Frontend (React + Vite)** : **Vite** offre une expérience de développement ultra-rapide (HMR instantané) comparé à des solutions plus anciennes comme Create React App. **React** reste le leader pour la création d'interfaces utilisateur complexes.
-   **Styling (Tailwind CSS)** : Permet un développement rapide et un design system cohérent sans quitter le HTML/JSX.
-   **State Management (Zustand)** : Plus simple et léger que Redux, il offre une gestion d'état puissante avec un minimum de boilerplate.
-   **Backend (Firebase)** : C'est une solution "Backend-as-a-Service" (BaaS) qui simplifie énormément le développement.
    -   **Firestore** : Base de données NoSQL, scalable, avec des capacités temps réel parfaites pour l'aperçu live.
    -   **Firebase Auth** : Gère l'authentification de manière sécurisée et simple.
    -   **Firebase Storage** : Idéal pour stocker des assets (photos de profil, etc.).
    -   **Cloud Functions** : Permet d'exécuter du code backend sans gérer de serveur (ex: pour des tâches complexes comme la génération de PDF côté serveur si besoin).

Cette stack "full-stack JavaScript/TypeScript" avec Firebase est extrêmement cohérente, performante et facile à maintenir pour une équipe de développement.

---

## Étape 2 – Stack Technique à utiliser (obligatoire)

-   **Frontend** :
    -   Framework : **React** avec **Vite** (en TypeScript)
    -   Styling : **Tailwind CSS**
    -   Gestion d'état : **Zustand**
    -   Formulaires : **React Hook Form**
    -   Animations : **Framer Motion**
-   **Backend** :
    -   Services : **Firebase**
    -   Base de données : **Firestore**
    -   Authentification : **Firebase Auth**
    -   Stockage : **Firebase Storage**
-   **Fonctionnalités spécifiques** :
    -   Génération de PDF : **jspdf** et **html2canvas** (pour "photographier" le CV HTML)
    -   Drag & Drop : **@dnd-kit/core**
    -   Internationalisation (i18n) : **i18next** avec **react-i18next**

---

## Étape 3 – Modèles de CV (minimum 7)

Le système de modèles sera conçu pour être modulaire. Chaque modèle sera une combinaison de composants React stylisés différemment.

1.  **CV Moderne** : Design épuré, typographie sans-serif, utilisation subtile de la couleur, mise en page en une ou deux colonnes.
2.  **CV Professionnel** : Structure classique, couleurs sobres (bleu, gris), typographie serif (ex: Garamond), idéal pour les secteurs corporate.
3.  **CV Minimaliste** : Beaucoup d'espace blanc, très peu de couleurs, focus sur le contenu, mise en page simple.
4.  **CV Créatif** : Utilisation audacieuse des couleurs et des polices, mise en page asymétrique, icônes personnalisées. Pour les designers, artistes.
5.  **CV Étudiant** : Met en avant la formation, les projets académiques et les stages. Structure claire et facile à lire.
6.  **CV Tech** : Design sobre, bien structuré, met en avant les compétences techniques, les projets GitHub, les certifications. Souvent en une seule colonne.
7.  **CV Classique** : Modèle intemporel, très structuré (type "Harvard"), avec des sections bien délimitées.

Chaque modèle sera un composant React qui prend les données du CV en props et les affiche selon sa propre mise en page et son propre style. La personnalisation (couleurs, police) sera gérée via des props ou un contexte React.

---

## Étape 4 – Structure du Projet

Voici une arborescence de projet cible, pensée pour la modularité et la scalabilité.

/
|-- .env.local # Fichier pour les variables d'environnement (clés Firebase)
|-- .gitignore
|-- index.html
|-- package.json
|-- vite.config.ts
|-- tsconfig.json
|-- tailwind.config.js
|-- postcss.config.js
|-- /public # Fichiers statiques (images, polices)
|-- /src
    |-- /assets # Images, icônes, etc.
    |-- /components # Composants réutilisables
    |   |-- /ui # Petits composants d'UI (Button, Input, Card, etc.)
    |   |-- /layout # Composants de structure (Navbar, Sidebar, Footer)
    |   |-- /cv # Composants spécifiques au CV (Header, Section, ExperienceItem)
    |-- /config # Fichiers de configuration (firebase, i18n)
    |   |-- firebase.ts
    |   |-- i18n.ts
    |-- /constants # Constantes de l'application (routes, clés de stockage)
    |-- /hooks # Hooks React personnalisés (ex: useAuth, useCv)
    |-- /lib # Fonctions utilitaires (formatters, validators)
    |-- /pages # Composants représentant les pages de l'application
    |   |-- HomePage.tsx
    |   |-- EditorPage.tsx
    |   |-- AuthPage.tsx
    |   |-- NotFoundPage.tsx
    |-- /services # Logique métier (communication avec Firebase)
    |   |-- authService.ts # Fonctions d'authentification
    |   |-- cvService.ts # Fonctions CRUD pour les CVs
    |-- /store # Gestion d'état global avec Zustand
    |   |-- useCvStore.ts # Store pour les données du CV en cours d'édition
    |   |-- useUserStore.ts # Store pour les informations de l'utilisateur
    |-- /styles
    |   |-- index.css # Fichier CSS global avec les directives Tailwind
    |-- /templates # Composants des modèles de CV
    |   |-- ModernTemplate.tsx
    |   |-- ProfessionalTemplate.tsx
    |   |-- ... (autres modèles)
    |   |-- BaseTemplate.tsx # (Optionnel) Un composant de base partagé
    |-- /types # Définitions de types TypeScript
    |   |-- cv.ts # Type pour la structure d'un CV
    |   |-- user.ts # Type pour l'utilisateur
    |-- App.tsx # Composant racine avec le routing
    |-- main.tsx # Point d'entrée de l'application

---

## Étape 5 – Connexion à Firebase (Guide Complet)

### 1. Création du projet Firebase

-   Allez sur la [console Firebase](https://console.firebase.google.com/).
-   Cliquez sur "Ajouter un projet".
-   Donnez un nom à votre projet (ex: `cv-app-clone`).
-   Suivez les étapes de création.

### 2. Activation des services

Dans le menu de gauche de votre projet Firebase :
-   **Authentication** : Allez dans l'onglet "Authentication", cliquez sur "Commencer", puis activez le fournisseur "E-mail/Mot de passe".
-   **Firestore Database** : Allez dans "Firestore Database", cliquez sur "Créer une base de données", choisissez le mode **Production**, sélectionnez une région, puis cliquez sur "Activer".
-   **Storage** : Allez dans "Storage", cliquez sur "Commencer", suivez les étapes de configuration.

### 3. Récupération des clés d'API

-   Dans les paramètres de votre projet (icône d'engrenage), allez dans "Paramètres du projet".
-   Dans l'onglet "Général", descendez jusqu'à "Vos applications".
-   Cliquez sur l'icône web `</>` pour enregistrer une nouvelle application web.
-   Donnez un nom à votre application, puis cliquez sur "Enregistrer l'application".
-   Firebase vous fournira un objet de configuration `firebaseConfig`. Copiez-le.

### 4. Configuration du fichier `firebase.ts`

1.  Créez un fichier `.env.local` à la racine de votre projet.
2.  Collez-y vos clés en les préfixant avec `VITE_` (pour que Vite les expose au frontend) :

    ```
    VITE_FIREBASE_API_KEY="xxx"
    VITE_FIREBASE_AUTH_DOMAIN="xxx"
    VITE_FIREBASE_PROJECT_ID="xxx"
    VITE_FIREBASE_STORAGE_BUCKET="xxx"
    VITE_FIREBASE_MESSAGING_SENDER_ID="xxx"
    VITE_FIREBASE_APP_ID="xxx"
    ```

3.  Créez le fichier `src/config/firebase.ts` :

    ```typescript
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

    // Exporter les services
    export const auth = getAuth(app);
    export const db = getFirestore(app);
    export const storage = getStorage(app);
    ```

### 5. Sécurisation avec les règles Firestore

Allez dans l'onglet "Règles" de Firestore. Remplacez les règles par défaut par celles-ci pour commencer. Elles autorisent uniquement les utilisateurs connectés à lire et écrire leurs propres documents.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Les utilisateurs ne peuvent lire/écrire que dans leur propre collection de CVs
    match /users/{userId}/cvs/{cvId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### 6. Structure des collections Firestore

-   `/users/{userId}` : Collection pour les utilisateurs.
    -   Document contenant des informations sur l'utilisateur (email, nom, etc.).
    -   `/users/{userId}/cvs/{cvId}` : Sous-collection contenant les CVs de cet utilisateur.
        -   Chaque document `{cvId}` représente un CV et contient toutes ses données (titre, sections, etc.).

---

## Étape 6 – Fonctionnalités Clés

-   **Création de Compte / Connexion** : Via Firebase Auth (email/password).
-   **Mode Invité** : Les CVs créés sans être connecté sont sauvegardés dans le `localStorage` du navigateur.
-   **Dashboard Utilisateur** : Affiche la liste des CVs créés et sauvegardés dans Firestore.
-   **Éditeur de CV** :
    -   Formulaire pour éditer les informations (détails personnels, expériences, etc.).
    -   Utilisation de `React Hook Form` pour la gestion du formulaire.
-   **Aperçu en Temps Réel** : Le CV affiché se met à jour instantanément à chaque modification dans le formulaire grâce à `Zustand`.
-   **Sauvegarde Cloud** : Un bouton "Sauvegarder" envoie les données du store Zustand vers Firestore.
-   **Duplication de CV** : Fonction qui lit un CV existant depuis Firestore, en crée une copie avec un nouvel ID et l'enregistre.
-   **Export PDF** : Utilise `html2canvas` pour "capturer" le composant du template de CV en image, puis `jspdf` pour insérer cette image dans un document PDF et le télécharger.
-   **Changement de Template** : L'utilisateur peut sélectionner un template différent à tout moment, et le composant d'aperçu est remplacé dynamiquement.

---

## Étape 7 – Lancement en Local

### 1. Installation des dépendances

Après avoir cloné le projet, installez les dépendances nécessaires :

```bash
npm install
```

### 2. Variables d'environnement

-   Créez un fichier `.env.local` à la racine du projet.
-   Remplissez-le avec vos clés d'API Firebase comme expliqué à l'étape 5.

### 3. Commandes NPM

-   **Lancer le serveur de développement** :
    ```bash
    npm run dev
    ```
    L'application sera disponible sur `http://localhost:5173`.

-   **Builder pour la production** :
    ```bash
    npm run build
    ```
    Les fichiers statiques seront générés dans le dossier `/dist`.

-   **Linter le code** :
    ```bash
    npm run lint
    ```
