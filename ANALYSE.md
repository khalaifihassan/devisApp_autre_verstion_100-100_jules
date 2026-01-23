# ÉTAPE 1 – ANALYSE TECHNIQUE DU SITE CV.fr

## Stack Technique Probable de CV.fr

*   **Frontend :** **React.js**
    *   **Justification :** Le site se comporte comme une *Single Page Application* (SPA). La navigation est fluide et les mises à jour de l'interface (comme l'aperçu du CV) sont instantanées, ce qui est caractéristique de React. L'interactivité poussée et la gestion complexe de l'état du formulaire de création de CV sont des cas d'usage où React excelle.

*   **Backend :** **Node.js** (probablement avec un framework comme Express.js ou NestJS)
    *   **Justification :** L'utilisation de JavaScript sur toute la stack (full-stack) est une approche courante et efficace, surtout avec un frontend React. Le backend gère une API (probablement REST) pour l'authentification des utilisateurs, les opérations CRUD (Create, Read, Update, Delete) sur les CV, et la génération des PDF, qui est souvent réalisée côté serveur pour garantir l'uniformité du rendu.

*   **Base de données :** **MongoDB** ou **PostgreSQL**
    *   **Justification :** La structure d'un CV est riche et peut varier d'un utilisateur à l'autre. Une base de données NoSQL comme MongoDB (ou Firestore, notre choix) est parfaitement adaptée à ce type de données flexibles et semi-structurées. PostgreSQL reste une alternative solide si des relations complexes entre les données sont nécessaires.

*   **Hébergement :** Un fournisseur Cloud majeur tel que **AWS, Google Cloud Platform (GCP)** ou **OVHcloud**.
    *   **Justification :** Un service SaaS à fort trafic nécessite une infrastructure scalable, fiable et sécurisée. Ces plateformes offrent tous les services requis : hébergement du frontend (ex: Vercel, AWS S3/CloudFront), des serveurs backend (ex: AWS EC2, Google App Engine), des bases de données managées, et du stockage de fichiers (ex: AWS S3, Google Cloud Storage).

## Stack Cible pour Notre Clone (Équivalente ou Meilleure)

La stack technique imposée pour ce projet est non seulement moderne et performante, mais elle est surtout parfaitement alignée avec les besoins d'un constructeur de CV en ligne.

*   **Frontend :**
    *   **React + Vite :** Offre une expérience de développement ultra-rapide.
    *   **Tailwind CSS :** Idéal pour construire une interface sur-mesure rapidement sans quitter le HTML.
    *   **Zustand :** Un gestionnaire d'état simple, léger et puissant, parfait pour éviter la complexité de Redux.

*   **Backend :**
    *   **Firebase (BaaS) :** Une solution *Backend-as-a-Service* qui nous abstrait de la gestion d'infrastructure.
        *   **Firestore :** Base de données NoSQL en temps réel, scalable et parfaite pour la structure de nos CV.
        *   **Firebase Auth :** Service d'authentification complet et sécurisé.
        *   **Firebase Storage :** Stockage de fichiers simple et efficace pour les PDF exportés ou les photos de profil.
        *   **Cloud Functions :** Si des logiques backend plus complexes sont nécessaires (ex: traitement d'image, génération de PDF côté serveur avancée).

Cette architecture *serverless* est non seulement moderne, mais aussi extrêmement scalable et optimisée en termes de coûts.