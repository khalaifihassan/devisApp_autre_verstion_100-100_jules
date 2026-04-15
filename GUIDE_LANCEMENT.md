# Guide de Lancement Local

## Prérequis
*   Node.js (v18+)
*   npm ou yarn

## Installation

1.  **Cloner le dépôt**
    ```bash
    git clone <repository-url>
    cd cv-builder-clone
    ```

2.  **Installer les dépendances**
    ```bash
    npm install
    ```

3.  **Configurer l'environnement**
    *   Copier le fichier `.env.example` en `.env`.
    *   Remplir les clés Firebase (voir `GUIDE_FIREBASE.md`).

4.  **Lancer le projet**
    ```bash
    npm run dev
    ```

## Commandes Utiles
*   `npm run build` : Prépare l'application pour la production.
*   `npm run lint` : Vérifie la qualité du code.
*   `npm run preview` : Lance la version de production localement.
