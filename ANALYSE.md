# ÉTAPE 1 : ANALYSE TECHNIQUE

## 1. Stack probable de CV.fr

Après analyse du site CV.fr, voici la stack technique qui semble la plus probable :

-   **Frontend** : **Next.js (React)**
    -   **Indices** : Le rendu est extrêmement rapide, quasi instantané, ce qui suggère du Server-Side Rendering (SSR) ou du Static Site Generation (SSG). Les balises HTML (ex: `<div id="__next">`) et les scripts chargés sont des indicateurs clairs de l'utilisation de Next.js. Le SEO est excellent, ce qui est un des points forts de ce framework.
    -   **Styling** : **Styled Components** ou **Emotion**.
    -   **Indices** : Les noms de classes CSS sont générés dynamiquement et attachés à des composants spécifiques, une technique typique des solutions CSS-in-JS pour éviter les conflits de style.

-   **Backend** : **Node.js avec un framework comme Express.js ou NestJS**
    -   **Indices** : La cohérence de l'écosystème JavaScript (React côté front) rend un backend Node.js très probable. L'API est performante et gère efficacement l'authentification et la manipulation de données, ce qui pointe vers un framework robuste.

-   **Base de données** : **PostgreSQL** ou **MongoDB**
    -   **PostgreSQL** : Idéal pour les données structurées comme les profils utilisateurs, les CV, et les sections. Sa robustesse et sa fiabilité en font un choix courant pour les applications SaaS.
    -   **MongoDB** : Une alternative NoSQL qui offrirait plus de flexibilité pour stocker les CV, dont la structure peut varier (champs optionnels, etc.).

-   **Hébergement** : **Vercel** ou **AWS**
    -   **Vercel** : Le choix naturel pour un projet Next.js, offrant une intégration parfaite, un déploiement continu et des performances optimisées pour ce framework.
    -   **AWS** : Une solution plus globale et scalable, qui pourrait héberger le backend, la base de données et le stockage de fichiers (via S3).

-   **Génération de PDF** : Une librairie côté serveur comme **Puppeteer**.
    -   **Indices** : La génération de PDF est une tâche lourde. La déléguer au backend via un outil comme Puppeteer (qui pilote un navigateur headless) permet de ne pas bloquer le navigateur du client et d'assurer un rendu pixel-perfect du CV.

## 2. Stack cible pour notre clone

Notre objectif est de créer une application tout aussi performante, mais avec une stack plus moderne, plus simple à gérer pour un développeur seul ou une petite équipe, et optimisée pour un développement rapide.

-   **Frontend** : **React + Vite**
    -   **Justification** : Vite offre une expérience de développement ultra-rapide grâce à son Hot Module Replacement (HMR) quasi instantané. React, via son écosystème mature, nous donne accès à une multitude de librairies.

-   **Styling** : **Tailwind CSS**
    -   **Justification** : C'est un framework "utility-first" qui permet de construire des designs complexes directement dans le HTML, sans quitter son éditeur. Il est extrêmement customisable et maintenable.

-   **State Management** : **Zustand**
    -   **Justification** : Plus simple et léger que Redux. Sa gestion d'état basée sur les hooks est intuitive et minimale, parfaite pour la plupart des besoins de notre application sans la complexité d'un boilerplate lourd.

-   **Backend & Base de Données** : **Firebase (Backend-as-a-Service)**
    -   **Justification** : Firebase nous fournit une solution tout-en-un qui est scalable, sécurisée et gérée par Google.
        -   **Firestore** : Une base de données NoSQL en temps réel, parfaite pour synchroniser instantanément les modifications du CV entre l'éditeur et l'aperçu.
        -   **Firebase Authentication** : Gère l'authentification (email/password, social logins) de manière sécurisée avec très peu de configuration.
        -   **Firebase Storage** : Idéal pour stocker des fichiers comme les photos de profil des utilisateurs.

-   **Génération de PDF** : **`jspdf` + `html2canvas`**
    -   **Justification** : Cette combinaison permet de générer le PDF directement dans le navigateur du client. `html2canvas` "photographie" le CV affiché à l'écran, et `jspdf` convertit cette image en PDF. C'est plus simple à mettre en œuvre qu'une solution backend et suffisant pour notre usage local.

-   **Autres librairies clés** :
    -   **`react-router-dom`** : Pour gérer la navigation côté client.
    -   **`@dnd-kit/core`** : Une excellente librairie pour le Drag & Drop, nécessaire pour réorganiser les sections du CV.
    -   **`i18next`** : Pour rendre l'application multilingue (FR/EN) de manière simple et efficace.
    -   **`react-hook-form`** : Pour gérer les formulaires de manière performante et simple.
