# Guide de Lancement Local

Suivez ces étapes pour lancer le projet sur votre machine.

## 1. Prérequis
- Node.js (v18 ou supérieur)
- npm ou yarn

## 2. Installation
1. Clonez le dépôt (ou téléchargez les fichiers).
2. Ouvrez un terminal dans le dossier racine.
3. Installez les dépendances :
   ```bash
   npm install
   ```

## 3. Configuration des Variables d'Environnement
Créez un fichier `.env.local` à la racine et ajoutez vos clés Firebase (voir `GUIDE_FIREBASE.md`) :
```env
VITE_FIREBASE_API_KEY=xxx
VITE_FIREBASE_AUTH_DOMAIN=xxx
VITE_FIREBASE_PROJECT_ID=xxx
VITE_FIREBASE_STORAGE_BUCKET=xxx
VITE_FIREBASE_MESSAGING_SENDER_ID=xxx
VITE_FIREBASE_APP_ID=xxx
```

## 4. Lancement
Lancez le serveur de développement :
```bash
npm run dev
```
L'application sera accessible sur `http://localhost:5173`.

## 5. Build pour la Production
Pour générer les fichiers de production :
```bash
npm run build
```
Les fichiers seront générés dans le dossier `dist/`.
