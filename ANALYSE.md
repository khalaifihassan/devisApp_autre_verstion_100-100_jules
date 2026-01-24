# Étape 1 : Analyse Technique de CV.fr et Stack Cible

Ce document présente une analyse déductive de la stack technique potentiellement utilisée par le site CV.fr et définit la stack cible pour notre projet de clonage fonctionnel.

## 1. Analyse de la Stack Probable de CV.fr

En observant le comportement, les performances et les technologies visibles de CV.fr, on peut déduire une stack plausible.

### Frontend
- **Framework/Librairie** : Très probablement **React** ou **Vue.js**.
  - **Indices** : Le site est une Single Page Application (SPA) très réactive. Le DOM est manipulé dynamiquement sans rechargement de page lors de la navigation entre les sections de l'éditeur. L'inspection des outils de développement pourrait révéler des extensions comme React Dev Tools ou Vue.js Devtools. La structure des composants et les attributs HTML (ex: `data-reactroot`) sont des indicateurs forts.
- **Styling** : Probablement une solution de type **CSS-in-JS (Styled Components, Emotion)** ou un **framework UI (Material-UI, Ant Design)**.
  - **Indices** : Les noms de classes CSS sont souvent générés dynamiquement et non-sémantiques (ex: `css-1q2w3e4`), ce qui est typique du CSS-in-JS. L'uniformité et la complexité des composants (modales, popovers) suggèrent l'utilisation d'une bibliothèque de composants pré-stylés.

### Backend
- **Langage/Framework** : Probablement **Node.js avec Express.js ou NestJS**.
  - **Indices** : C'est un choix courant pour les backends servant des frontends JavaScript, permettant une cohésion linguistique (JavaScript partout). Les API sont probablement de type REST ou GraphQL, servant à la gestion des comptes utilisateurs, à la sauvegarde des CV et à la génération des PDF.
- **Base de données** : **MongoDB** ou **PostgreSQL**.
  - **Indices** : Pour un service de création de CV, la flexibilité d'une base de données NoSQL comme MongoDB est un atout pour stocker des structures de CV variées et évolutives. Une base de données relationnelle comme PostgreSQL serait également un choix robuste, notamment pour gérer les relations entre utilisateurs et CV.

### Hébergement & Services Tiers
- **Hébergement** : Plateformes comme **Vercel, Netlify** pour le frontend, et **AWS (EC2, S3), Heroku, ou Google Cloud** pour le backend.
  - **Indices** : La rapidité de déploiement et les optimisations (CDN, Edge functions) offertes par Vercel et Netlify sont idéales pour les applications React/Vue. AWS et Google Cloud fournissent l'écosystème complet nécessaire (calcul, stockage, base de données) pour une application SaaS scalable.
- **Authentification** : Service tiers comme **Auth0, Firebase Auth** ou une solution maison avec JWT (JSON Web Tokens).
  - **Indices** : L'utilisation d'un service délégué accélère le développement et renforce la sécurité.
- **Génération de PDF** : Une librairie côté serveur (ex: **Puppeteer**) ou côté client (ex: **jsPDF**).
  - **Indices** : Si le PDF est généré instantanément côté client, la charge est répartie, mais le rendu peut varier selon le navigateur. Une génération côté serveur garantit un rendu uniforme mais consomme des ressources serveur.

---

## 2. Stack Cible pour le Clone : `cv-builder-clone`

Notre stack est choisie pour être moderne, performante, facile à maintenir et conçue pour une future mise en production.

### Frontend
- **Framework** : **React** via **Vite**.
  - **Justification** : React est l'écosystème le plus mature avec une communauté immense. Vite offre une expérience de développement ultra-rapide (HMR instantané) et des builds optimisés. Le choix de **TypeScript** ajoute une couche de sécurité et de maintenabilité indispensable pour un projet scalable.
- **Styling** : **Tailwind CSS**.
  - **Justification** : C'est une approche "utility-first" qui permet de construire des designs complexes et sur-mesure très rapidement sans quitter le HTML. C'est extrêmement maintenable et performant, car il purge les classes non utilisées lors du build.
- **State Management** : **Zustand**.
  - **Justification** : Plus simple et moins verbeux que Redux, Zustand offre une gestion d'état centralisée puissante basée sur les hooks. C'est idéal pour gérer l'état global du CV en cours d'édition ou les informations de l'utilisateur.
- **Formulaires** : **React Hook Form**.
  - **Justification** : Performances optimales (basé sur les "uncontrolled components"), validation facile (avec des schémas Yup ou Zod) et une API simple et intuitive.
- **Animations** : **Framer Motion**.
  - **Justification** : Une librairie d'animation déclarative et puissante pour React, qui rend l'ajout de transitions fluides et d'animations complexes très accessible.

### Backend & Services
- **Plateforme** : **Firebase**.
  - **Justification** : Firebase est une plateforme "Backend-as-a-Service" (BaaS) qui simplifie énormément le développement.
    - **Firestore** : Une base de données NoSQL, en temps réel, scalable et facile à utiliser. Parfait pour la sauvegarde des CV.
    - **Firebase Authentication** : Gère l'authentification (email/password, social logins) de manière sécurisée et clé en main.
    - **Firebase Storage** : Idéal pour stocker des fichiers, comme les photos de profil des utilisateurs.
    - **Cloud Functions (Optionnel)** : Pour du code backend qui doit s'exécuter dans un environnement sécurisé (ex: traitement d'image, génération de PDF côté serveur si nécessaire).

### Outils Complémentaires
- **PDF Generation** : **jsPDF** et **html2canvas**.
  - **Justification** : Ces librairies permettent de "capturer" une partie du DOM (le CV prévisualisé) et de le convertir en PDF directement dans le navigateur. C'est une solution simple et efficace pour notre besoin.
- **Drag & Drop** : **dnd-kit**.
  - **Justification** : Une librairie moderne, performante et accessible pour implémenter le glisser-déposer, utile pour réorganiser les sections du CV.
- **Internationalisation (i18n)** : **i18next** avec **react-i18next**.
  - **Justification** : La solution standard et la plus complète pour la traduction dans l'écosystème React.
