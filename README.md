# CV Builder - Clone

Ce projet est un clone fonctionnel du site CV.fr, conçu pour être utilisé en local. Il a été développé avec une architecture moderne, scalable et propre, sans copier le code source original.

L'objectif est de fournir un outil puissant et flexible pour créer, gérer et exporter des CVs professionnels, tout en servant de cas d'étude pour une architecture d'application web moderne.

## 📚 Documentation Complète

Toute la conception et la documentation du projet sont divisées en plusieurs fichiers pour plus de clarté.

*   **[📄 ANALYSE.md](./ANALYSE.md)** : Analyse technique de CV.fr et justification de la stack technique choisie.
*   **[🏗️ STRUCTURE.md](./STRUCTURE.md)** : Description détaillée de l'arborescence du projet et du rôle de chaque module.
*   **[🔥 GUIDE_FIREBASE.md](./GUIDE_FIREBASE.md)** : Guide complet pour la configuration de Firebase (Auth, Firestore, Storage).
*   **[🚀 GUIDE_LANCEMENT.md](./GUIDE_LANCEMENT.md)** : Instructions détaillées pour installer et lancer le projet en local.

---

## 🛠️ Stack Technique

*   **Frontend**: React, Vite, TypeScript, Tailwind CSS
*   **Gestion d'état**: Zustand
*   **Formulaires**: React Hook Form
*   **Animations**: Framer Motion
*   **Backend**: Firebase (Authentication, Firestore, Storage)
*   **Génération PDF**: jspdf, html2canvas
*   **Internationalisation**: i18next

---

## 🚀 Démarrage Rapide

Pour lancer le projet sur votre machine, suivez les instructions détaillées dans le **[GUIDE_LANCEMENT.md](./GUIDE_LANCEMENT.md)**.

Les étapes de base sont :

1.  **Installer les dépendances :**
    ```bash
    npm install
    ```
2.  **Configurer les variables d'environnement** (voir le guide Firebase).
3.  **Lancer le serveur de développement :**
    ```bash
    npm run dev
    ```
