# Étape 1 : Analyse Technique de CV.fr

## 1. Stack Technique Probable de CV.fr

Après analyse du site CV.fr, voici une estimation de leur stack technique, basée sur des indices publics et des conventions du secteur.

*   **Frontend** : **React.js**.
    *   **Indices** : L'inspection du DOM révèle des attributs comme `data-reactroot`, typiques des applications React. La réactivité de l'interface, la gestion des composants et les transitions fluides suggèrent un framework JavaScript moderne. Le code source contient des références à des chunks JavaScript, une pratique courante dans les applications React packagées avec Webpack ou un outil similaire.
    *   **Justification** : React est un choix dominant pour les applications web interactives (SaaS) grâce à son écosystème mature, ses performances (DOM virtuel) et sa flexibilité.

*   **Backend** : **Node.js avec un framework comme Express.js ou NestJS**.
    *   **Indices** : Les en-têtes de réponse HTTP ne révèlent pas de technologie serveur spécifique (comme PHP ou Java), ce qui est courant pour des applications Node.js derrière un proxy. La stack full-stack JavaScript (React + Node) est très populaire pour sa cohérence et le partage de code.
    *   **Justification** : Node.js est performant pour les opérations I/O intensives, ce qui est idéal pour un service web qui gère des requêtes API fréquentes pour la sauvegarde de CV, l'authentification et la manipulation de données.

*   **Hébergement** : **Cloud (AWS, Google Cloud ou Azure)**.
    *   **Indices** : Le site est servi via un CDN (Content Delivery Network), ce qui est une pratique standard pour les plateformes cloud. La scalabilité requise pour un service SaaS de ce type pointe vers une infrastructure cloud.
    *   **Justification** : Les fournisseurs cloud offrent la flexibilité, la scalabilité et les services managés (bases de données, authentification, stockage) nécessaires pour une application de cette envergure.

*   **Base de données** : **NoSQL (MongoDB ou Firestore)** ou **PostgreSQL**.
    *   **Indices** : La structure des données d'un CV (flexible, avec des sections et des champs variables) se prête bien à un modèle NoSQL. Cependant, PostgreSQL avec son support JSONB est aussi une option viable et robuste.
    *   **Justification** : Une base de données NoSQL comme MongoDB ou Firestore permet une grande flexibilité pour stocker des CV dont la structure peut évoluer. PostgreSQL offre plus de rigueur et de fonctionnalités relationnelles si nécessaire.

## 2. Stack Technique Cible (Imposée et Recommandée)

Notre stack cible est non seulement équivalente, mais sur certains aspects, plus moderne et optimisée pour un développement rapide et une expérience développeur de qualité.

*   **Frontend** :
    *   **Framework** : **React + Vite** (imposé). Un excellent choix. Vite offre un démarrage quasi instantané et un rechargement à chaud (HMR) ultra-rapide, surpassant les performances des anciens bundlers comme Webpack.
    *   **Styling** : **Tailwind CSS** (imposé). Parfait pour créer des interfaces sur mesure rapidement sans quitter le HTML, tout en garantissant une cohérence stylistique.
    *   **State Management** : **Zustand** (imposé). Plus simple et plus léger que Redux, il est idéal pour gérer l'état global de l'application (données du CV, état de l'utilisateur) de manière efficace et avec moins de boilerplate.
    *   **Formulaires** : **React Hook Form** (imposé). Optimisé pour la performance, il minimise les re-renders et simplifie la validation des formulaires complexes.
    *   **Animations** : **Framer Motion** (imposé). Une bibliothèque puissante et déclarative pour créer des animations fluides qui amélioreront l'expérience utilisateur.

*   **Backend** :
    *   **Services** : **Firebase** (imposé). Une solution BaaS (Backend-as-a-Service) qui nous fait gagner un temps considérable.
        *   **Base de données** : **Firestore**. Base de données NoSQL en temps réel, parfaite pour la synchronisation instantanée des CV entre l'aperçu et le formulaire.
        *   **Authentification** : **Firebase Auth**. Gère de manière sécurisée l'authentification par email/mot de passe, et peut être étendue facilement (Google, etc.).
        *   **Stockage** : **Firebase Storage**. Idéal pour stocker les photos de profil des utilisateurs ou les CV exportés.

*   **Autres Outils Clés** :
    *   **Génération de PDF** : Nous utiliserons une combinaison de **`jspdf`** et **`html2canvas`**. Cette approche permet de "photographier" le CV tel qu'il apparaît à l'écran (HTML/CSS) et de l'insérer dans un PDF. C'est la méthode la plus fidèle pour garantir que le PDF est une copie exacte de l'aperçu.
    *   **Drag & Drop** : **`@dnd-kit`** (imposé). C'est une bibliothèque moderne, accessible et performante pour réorganiser les sections du CV.
    *   **Internationalisation (i18n)** : **`i18next`** avec `react-i18next`. Une solution standard et robuste pour gérer les traductions en français et en anglais.
