# CV Builder - Clone

Ce projet est un clone fonctionnel du site CV.fr, conçu pour une utilisation locale. Il a été développé avec une architecture moderne, scalable et propre.

## Documentation

Ce projet est accompagné d'une documentation détaillée pour faciliter sa compréhension, son installation et son développement.

-   **[Analyse Technique (`ANALYSE.md`)]** : Découvrez l'analyse de la stack technique de CV.fr et les justifications de la stack cible choisie pour ce projet.
-   **[Structure du Projet (`STRUCTURE.md`)]** : Explorez l'arborescence complète du projet et les responsabilités de chaque module.
-   **[Guide Firebase (`GUIDE_FIREBASE.md`)]** : Suivez le guide pas à pas pour configurer le backend Firebase (Firestore, Auth, Storage).
-   **[Guide de Lancement (`GUIDE_LANCEMENT.md`)]** : Consultez les instructions pour installer les dépendances et lancer le projet en local.

## Lancement Rapide

1.  **Installez les dépendances :**
    ```bash
    npm install
    ```
2.  **Configurez vos variables d'environnement :**
    -   Créez un fichier `.env.local` à la racine.
    -   Suivez les instructions dans `GUIDE_FIREBASE.md` pour obtenir et ajouter vos clés d'API.
3.  **Lancez le serveur de développement :**
    ```bash
    npm run dev
    ```

L'application sera alors disponible sur `http://localhost:5173`.
