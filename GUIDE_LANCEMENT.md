# Guide de Lancement Local

Suivez ces étapes pour lancer le clone de CV.fr sur votre machine.

## 1. Prérequis
- Node.js (v18 ou supérieur)
- npm ou yarn

## 2. Installation
1. Clonez le dépôt ou téléchargez les sources.
2. Installez les dépendances :
   ```bash
   npm install
   ```

## 3. Configuration de l'environnement
Créez un fichier `.env` à la racine du projet et ajoutez vos clés Firebase (voir `GUIDE_FIREBASE.md`) :
```env
VITE_FIREBASE_API_KEY=votre_cle
VITE_FIREBASE_AUTH_DOMAIN=votre_domaine
VITE_FIREBASE_PROJECT_ID=votre_id
VITE_FIREBASE_STORAGE_BUCKET=votre_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_sender_id
VITE_FIREBASE_APP_ID=votre_app_id
```

*Note : L'application fonctionnera en mode démo si les variables ne sont pas renseignées, mais la sauvegarde cloud ne sera pas effective.*

## 4. Lancement
Pour démarrer le serveur de développement :
```bash
npm run dev
```
L'application sera accessible sur `http://localhost:5173`.

## 5. Build de Production
Pour générer les fichiers optimisés pour la production :
```bash
npm run build
```
Les fichiers seront générés dans le dossier `dist/`.

## 6. Structure des sections CV
- **Éditeur** : `/editor/nouveau`
- **Dashboard** : `/dashboard`
- **Connexion** : `/login`
