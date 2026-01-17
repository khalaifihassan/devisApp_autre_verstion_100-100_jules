# CV Builder - Clone Fonctionnel de CV.fr

Ce projet est une implémentation moderne et fonctionnelle d'un éditeur de CV en ligne, inspiré par CV.fr. L'objectif est de fournir une application web performante, scalable et maintenable pour la création, la gestion et l'export de CV.

## Documentation Complète

Ce projet est accompagné d'une série de documents qui définissent son architecture, ses technologies et son fonctionnement.

*   **[Étape 1 : Analyse Technique](./ANALYSE_TECHNIQUE.md)**
    *   Analyse de la stack technique probable de CV.fr et justification de la stack cible choisie pour ce projet.

*   **[Étape 2 : Stack Technique](./STACK_TECHNIQUE.md)**
    *   Liste détaillée des technologies, frameworks et bibliothèques utilisés.

*   **[Étape 4 : Structure du Projet](./STRUCTURE_PROJET.md)**
    *   Description de l'arborescence des fichiers et des responsabilités de chaque module.

*   **[Étape 5 : Guide de Connexion Firebase](./GUIDE_FIREBASE.md)**
    *   Instructions complètes pour la configuration de Firebase (Auth, Firestore, Storage).

*   **[Étape 6 : Fonctionnalités Clés](./FONCTIONNALITES_CLES.md)**
    *   Détail des fonctionnalités principales de l'application.

*   **[Étape 7 : Guide de Lancement en Local](./LANCEMENT_LOCAL.md)**
    *   Instructions pour installer et lancer le projet sur un poste de développement.

## Démarrage Rapide (Quick Start)

Pour lancer le projet en local, suivez ces étapes :

1.  **Prérequis :** Assurez-vous d'avoir Node.js (v18+) et npm installés.
2.  **Installation :**
    ```bash
    npm install
    ```
3.  **Configuration :**
    *   Créez un fichier `.env.local` à la racine du projet.
    *   Remplissez-le avec vos clés d'API Firebase (voir le [guide Firebase](./GUIDE_FIREBASE.md)).
4.  **Lancement :**
    ```bash
    npm run dev
    ```
5.  Ouvrez votre navigateur à l'adresse `http://localhost:5173`.

Pour plus de détails, consultez le [guide de lancement complet](./LANCEMENT_LOCAL.md).
