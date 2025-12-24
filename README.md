# CV.fr Clone - Architecture & Guide de Développement

Ce document sert de feuille de route complète pour la création d'un clone fonctionnel du site CV.fr. Il détaille l'analyse technique, la stack choisie, la structure du projet, et les étapes de configuration et de développement.

## ÉTAPE 1 – ANALYSE TECHNIQUE ET STACK

### 1.1. Analyse de la Stack Probale de CV.fr

Après analyse du site CV.fr, voici la stack technique la plus probable utilisée, basée sur des indices de performance, de SEO et d'expérience utilisateur :

*   **Frontend** : Probablement **React** ou un framework similaire (Vue.js, Angular).
    *   **Justification** : Le site est une Single Page Application (SPA) très réactive, avec des mises à jour dynamiques de l'aperçu du CV sans rechargement de page. L'excellente performance SEO suggère l'utilisation de Server-Side Rendering (SSR) ou de Static Site Generation (SSG), souvent mis en œuvre avec des frameworks comme **Next.js** (pour React) ou Nuxt.js (pour Vue).
*   **Backend** : Un backend sur mesure, potentiellement **Node.js** avec un framework comme Express.js ou NestJS, ou encore **PHP** avec Symfony/Laravel.
    *   **Justification** : La gestion des comptes utilisateurs, la sauvegarde des CV en base de données, et la génération de PDF nécessitent une logique serveur robuste. Le choix de Node.js est courant pour les applications basées sur JavaScript, tandis que PHP est une solution éprouvée et performante pour ce type de service.
*   **Base de données** : Une base de données **SQL** (comme PostgreSQL ou MySQL) ou **NoSQL** (comme MongoDB).
    *   **Justification** : PostgreSQL serait idéal pour structurer les données des utilisateurs et les relations, tandis que MongoDB offrirait une grande flexibilité pour stocker les données de CV, dont la structure peut varier.
*   **Hébergement** : Des plateformes cloud comme **AWS**, **Google Cloud Platform (GCP)** ou **Vercel**.
    *   **Justification** : Ces services offrent la scalabilité, la fiabilité et les outils nécessaires (hébergement frontend, backend serverless, bases de données managées, stockage de fichiers) pour une application à fort trafic.

### 1.2. Stack Cible Proposée : Une Approche Moderne et Scalable

Pour notre clone, nous utiliserons une stack moderne qui optimise la productivité des développeurs, la performance et la scalabilité, tout en simplifiant l'infrastructure.

*   **Frontend** :
    *   **React + Vite** : Pour un développement ultra-rapide et une expérience de build optimisée.
    *   **Tailwind CSS** : Pour un design rapide, cohérent et personnalisable sans quitter le HTML.
    *   **Zustand** : Pour une gestion d'état simple, légère et puissante.
    *   **React Hook Form** : Pour gérer les formulaires de création de CV de manière performante et simple.
    *   **Framer Motion** : Pour ajouter des animations fluides et professionnelles.
    *   **dnd-kit** : Pour implémenter le "drag and drop" de manière accessible et performante.
*   **Backend (Serverless)** :
    *   **Firebase** : Une plateforme complète qui nous fournit :
        *   **Firestore** : Base de données NoSQL en temps réel pour stocker les CV.
        *   **Firebase Authentication** : Gestion sécurisée des comptes utilisateurs (email/password, social logins).
        *   **Cloud Storage** : Pour stocker les avatars des utilisateurs ou d'autres fichiers.
        *   **Cloud Functions** (si nécessaire) : Pour exécuter du code backend sans gérer de serveur (ex: génération de PDF côté serveur).
*   **Autres Outils Clés** :
    *   **pdf-lib** : Pour la génération de PDF côté client, offrant un export rapide et fiable.
    *   **i18next** : Pour gérer l'internationalisation (français / anglais).

Cette stack "full-stack JavaScript" avec une approche serverless est plus simple à maintenir et à scaler que l'architecture traditionnelle client/serveur, ce qui est idéal pour ce projet.

## ÉTAPE 2 – MODÈLES DE CV

Le projet implémentera 7 modèles de CV de base, avec une architecture permettant d'en ajouter facilement de nouveaux.

1.  **CV Moderne** : Design épuré, icônes, et typographie claire.
2.  **CV Professionnel** : Structure classique, couleurs sobres, idéal pour le monde de l'entreprise.
3.  **CV Minimaliste** : Focus sur le contenu, avec un minimum d'éléments graphiques.
4.  **CV Créatif** : Mise en page originale, utilisation audacieuse des couleurs et des polices.
5.  **CV Étudiant** : Met en avant la formation et les projets, avec une section pour les compétences.
6.  **CV Tech** : Adapté aux profils techniques, avec des sections pour les projets GitHub, les compétences techniques, etc.
7.  **CV Classique** : Un modèle intemporel et universellement accepté.

Chaque modèle sera un composant React distinct, modulaire, et personnalisable (couleurs, polices) via des props ou un contexte React.

## ÉTAPE 3 – STRUCTURE DU PROJET

Voici l'arborescence complète du projet et la responsabilité de chaque module.

```
/
├── public/                  # Fichiers statiques (favicon, images)
├── src/
│   ├── api/                 # Connexion et configuration des services externes (Firebase)
│   │   └── firebase.ts      # Fichier de configuration de Firebase
│   ├── assets/              # Polices, images, icônes
│   ├── components/
│   │   ├── common/          # Composants réutilisables (Button, Input, Modal)
│   │   ├── layout/          # Composants de mise en page (Header, Footer, Sidebar)
│   │   └── cv/              # Composants spécifiques au CV (Form, Preview, Section)
│   ├── constants/           # Constantes de l'application (routes, clés)
│   ├── contexts/            # Contextes React (AuthContext, ThemeContext)
│   ├── hooks/               # Hooks personnalisés (useAuth, useCvData)
│   ├── lib/                 # Librairies et helpers (pdfGenerator)
│   ├── locales/             # Fichiers de traduction (i18n)
│   │   ├── en.json
│   │   └── fr.json
│   ├── pages/               # Composants de page (HomePage, EditorPage, AuthPage)
│   ├── routes/              # Configuration du routage de l'application
│   │   └── AppRouter.tsx
│   ├── services/            # Logique métier (gestion des CV, interaction Firestore)
│   │   └── cvService.ts
│   ├── store/               # Gestion d'état global (Zustand)
│   │   └── cvStore.ts
│   ├── styles/              # Fichiers de style globaux (main.css)
│   └── templates/           # Composants pour chaque modèle de CV
│       ├── Modern/
│       │   └── index.tsx
│       └── ... (autres modèles)
├── .env.local               # Variables d'environnement (NE PAS COMMIT)
├── index.html               # Point d'entrée de l'application
├── package.json             # Dépendances et scripts
└── tsconfig.json            # Configuration TypeScript
```

## ÉTAPE 4 – CONNEXION À FIREBASE (GUIDE COMPLET)

### 4.1. Création et Configuration du Projet Firebase

1.  **Créer un projet Firebase** :
    *   Rendez-vous sur la [console Firebase](https://console.firebase.google.com/).
    *   Cliquez sur "Ajouter un projet" et suivez les instructions.
2.  **Activer les services** :
    *   Dans le menu de gauche, allez dans "Build".
    *   **Authentication** : Cliquez sur "Commencer", puis activez le fournisseur "E-mail/Mot de passe".
    *   **Firestore Database** : Cliquez sur "Créer une base de données", choisissez le mode **Production**, et sélectionnez votre emplacement.
    *   **Storage** : Cliquez sur "Commencer" et suivez les instructions de configuration.
3.  **Récupérer les clés d'API** :
    *   Dans les paramètres de votre projet (icône d'engrenage), allez dans "Paramètres du projet".
    *   Dans la section "Vos applications", cliquez sur l'icône web (`</>`) pour enregistrer une nouvelle application web.
    *   Donnez un nom à votre application et copiez l'objet `firebaseConfig` qui vous est fourni.

### 4.2. Configuration du Fichier `firebase.ts`

Créez un fichier `.env.local` à la racine de votre projet et collez-y vos clés Firebase, en les préfixant par `VITE_` pour qu'elles soient accessibles par Vite :

```
VITE_FIREBASE_API_KEY="xxx"
VITE_FIREBASE_AUTH_DOMAIN="xxx"
VITE_FIREBASE_PROJECT_ID="xxx"
VITE_FIREBASE_STORAGE_BUCKET="xxx"
VITE_FIREBASE_MESSAGING_SENDER_ID="xxx"
VITE_FIREBASE_APP_ID="xxx"
```

Ensuite, configurez votre fichier `src/api/firebase.ts` :

```typescript
// src/api/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
```

### 4.3. Sécurisation avec les Règles Firestore

Il est crucial de sécuriser votre base de données. Allez dans l'onglet "Règles" de Firestore et utilisez des règles comme celles-ci pour commencer :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Les utilisateurs ne peuvent lire et écrire que leurs propres CVs
    match /users/{userId}/cvs/{cvId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### 4.4. Structure des Collections Firestore

Une structure simple et efficace est de stocker les CV de chaque utilisateur dans une sous-collection de ce dernier.

```
- users (collection)
  - {userId} (document)
    - email: "user@example.com"
    - name: "John Doe"
    - cvs (sub-collection)
      - {cvId} (document)
        - title: "Mon CV de Développeur"
        - template: "Modern"
        - data: { ... } // Objet JSON contenant toutes les infos du CV
        - createdAt: timestamp
        - updatedAt: timestamp
```

## ÉTAPE 5 – FONCTIONNALITÉS CLÉS

*   **Création de CV via formulaire** : Un formulaire multi-étapes géré avec React Hook Form.
*   **Aperçu en temps réel** : Le CV se met à jour instantanément à chaque modification du formulaire.
*   **Sauvegarde Cloud** : Sauvegarde automatique et manuelle des CV dans Firestore.
*   **Duplication de CV** : Fonction pour cloner un CV existant et le modifier.
*   **Export PDF** : Génération d'un PDF de haute qualité à partir du composant React.
*   **Mode invité** : Possibilité de créer un CV sans compte, avec sauvegarde dans le `localStorage`. Une incitation à créer un compte sera affichée pour la sauvegarde cloud.
*   **Compte utilisateur** : Inscription et connexion pour gérer plusieurs CV.

## ÉTAPE 6 – LANCEMENT EN LOCAL

1.  **Cloner le projet** (une fois disponible) :
    `git clone <url_du_repo>`
2.  **Installer les dépendances** :
    `npm install`
3.  **Configurer les variables d'environnement** :
    *   Créez un fichier `.env.local` à la racine.
    *   Remplissez-le avec vos clés Firebase (voir étape 4.2).
4.  **Lancer le projet en mode développement** :
    `npm run dev`

L'application sera alors accessible sur `http://localhost:5173` (ou un port similaire).
