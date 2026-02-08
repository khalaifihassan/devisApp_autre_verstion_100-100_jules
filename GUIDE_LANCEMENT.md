# Guide de Lancement Local

## Prérequis
- Node.js (v18+)
- npm ou yarn

## Installation
1. Clonez le dépôt.
2. Installez les dépendances :
```bash
npm install
```

## Configuration
1. Créez un fichier `.env.local` basé sur `GUIDE_FIREBASE.md`.

## Lancement
```bash
npm run dev
```
Le projet sera accessible sur `http://localhost:5173`.

## Build pour Production
```bash
npm run build
```
Les fichiers seront générés dans le dossier `dist/`.
