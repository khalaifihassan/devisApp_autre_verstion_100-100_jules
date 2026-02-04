# Guide de Lancement Local

## Prérequis
- Node.js (v18+)
- npm ou yarn

## Installation
1. Clonez le dépôt (ou téléchargez les fichiers).
2. Installez les dépendances :
   ```bash
   npm install
   ```

## Configuration
Configurez votre fichier `.env.local` comme indiqué dans `GUIDE_FIREBASE.md`.

## Lancement
Pour démarrer le serveur de développement :
```bash
npm run dev
```
L'application sera disponible sur `http://localhost:5173`.

## Build de Production
```bash
npm run build
npm run preview
```
