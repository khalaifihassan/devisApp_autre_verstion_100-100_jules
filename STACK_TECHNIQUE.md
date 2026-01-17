# Étape 2 : Stack Technique du Projet

Ce document détaille la stack technique obligatoire à utiliser pour le développement du clone fonctionnel de CV.fr.

## Frontend

### 1. Framework & Bundler
*   **React** : Bibliothèque JavaScript pour construire des interfaces utilisateur.
*   **Vite** : Outil de build nouvelle génération pour une expérience de développement rapide.
*   **Langage** : TypeScript.

### 2. Styling
*   **Tailwind CSS** : Framework CSS "utility-first" pour un design rapide et personnalisé.

### 3. Gestion de l'État (State Management)
*   **Zustand** : Solution de gestion d'état minimaliste et puissante pour React.

### 4. Formulaires
*   **React Hook Form** : Bibliothèque performante pour la gestion des formulaires.

### 5. Animations
*   **Framer Motion** : Bibliothèque d'animation pour des transitions fluides et une UX améliorée.

### 6. Routage
*   **React Router Dom** : Pour la gestion de la navigation côté client.

## Backend

### 1. Plateforme (BaaS - Backend-as-a-Service)
*   **Firebase** : Plateforme de développement de Google.

### 2. Services Firebase
*   **Firestore** : Base de données NoSQL, scalable et temps réel pour stocker les données des utilisateurs et des CV.
*   **Firebase Authentication** : Service pour gérer l'authentification des utilisateurs (email/mot de passe, etc.).
*   **Firebase Storage** : Pour le stockage de fichiers (avatars, exports PDF).
*   **Cloud Functions (optionnel)** : Pour exécuter du code backend sans serveur, si des besoins spécifiques émergent (ex: traitement d'image, tâches automatisées).

## Outils & Bibliothèques Additionnelles

### 1. Génération de PDF
*   **jsPDF** & **html2canvas** : Pour la conversion de composants HTML/CSS en fichiers PDF exportables directement depuis le navigateur.

### 2. Drag & Drop
*   **@dnd-kit** : Bibliothèque moderne et accessible pour implémenter des fonctionnalités de glisser-déposer (ex: réorganisation des sections du CV).

### 3. Internationalisation (i18n)
*   **i18next** & **react-i18next** : Pour rendre l'application multilingue (Français / Anglais).

### 4. Linting & Formatting
*   **ESLint** & **Prettier** : Pour garantir une qualité de code constante et un style uniforme.
