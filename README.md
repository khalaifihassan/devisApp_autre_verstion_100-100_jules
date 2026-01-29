# CV Builder Clone

Ce projet est un clone fonctionnel du site CV.fr, conçu pour une utilisation locale. Il a été développé avec une architecture moderne, scalable et propre, en se basant sur une stack technique performante (React, Vite, Firebase, Tailwind CSS).

L'objectif est de fournir une plateforme robuste pour la création, la gestion et l'exportation de CVs, tout en servant de cas d'étude pour une architecture logicielle moderne.

## 📚 Documentation Complète

Toute la conception et l'architecture du projet sont documentées dans les fichiers suivants :

*   **[📄 ANALYSE.md](./ANALYSE.md)** : Une analyse technique de la stack probable de CV.fr et la justification de la stack cible choisie pour ce projet.
*   **[📁 STRUCTURE.md](./STRUCTURE.md)** : La description complète de l'arborescence du projet, avec les responsabilités de chaque dossier et fichier clé.
*   **[🔥 GUIDE_FIREBASE.md](./GUIDE_FIREBASE.md)** : Un guide pas à pas pour configurer le projet Firebase (Auth, Firestore, Storage) et l'intégrer à l'application.
*   **[🚀 GUIDE_LANCEMENT.md](./GUIDE_LANCEMENT.md)** : Les instructions complètes pour installer, configurer et lancer le projet en local.

## ✨ Quick Start / Démarrage Rapide

Pour lancer le projet rapidement, suivez ces étapes. Pour plus de détails, consultez le [guide de lancement complet](./GUIDE_LANCEMENT.md).

### 1. Prérequis
- Node.js (v18+)

### 2. Installation
```bash
# Clonez le projet (si ce n'est pas déjà fait)
git clone <URL_DU_PROJET>
cd cv-builder-clone

# Installez les dépendances
npm install
```

### 3. Configuration de Firebase
1. Créez un projet Firebase et activez **Authentication**, **Firestore** et **Storage**.
2. Récupérez vos clés d'API.
3. Créez un fichier `.env.local` à la racine du projet.
4. Copiez vos clés dans ce fichier en suivant le format ci-dessous :

```.env.local
VITE_FIREBASE_API_KEY="VOTRE_CLE"
VITE_FIREBASE_AUTH_DOMAIN="VOTRE_DOMAINE"
VITE_FIREBASE_PROJECT_ID="VOTRE_ID_PROJET"
VITE_FIREBASE_STORAGE_BUCKET="VOTRE_BUCKET"
VITE_FIREBASE_MESSAGING_SENDER_ID="VOTRE_SENDER_ID"
VITE_FIREBASE_APP_ID="VOTRE_APP_ID"
```

### 4. Lancement
```bash
npm run dev
```
L'application sera disponible sur `http://localhost:5173`.

## 🛠️ Scripts NPM

*   `npm run dev`: Lance le serveur de développement.
*   `npm run build`: Compile le projet pour la production.
*   `npm run lint`: Analyse le code avec ESLint.
*   `npm run preview`: Prévisualise le build de production.
