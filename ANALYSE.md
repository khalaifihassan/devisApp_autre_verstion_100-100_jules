# Analyse Technique - Clone CV.fr

## 1. Analyse de la Stack Probable de CV.fr

D'après l'observation du site et les standards actuels pour ce type de SaaS :

*   **Frontend :** Probablement **React** ou **Next.js**. Le site est extrêmement réactif, gère des états complexes (aperçu en temps réel) et utilise des routes dynamiques.
*   **Backend :** Architecture orientée microservices ou serverless. Utilisation probable de **Node.js** pour les API.
*   **Hébergement & Infra :** AWS (Cloudfront, S3) ou Google Cloud. Utilisation de CDN pour servir les assets et les modèles de CV.
*   **Génération de PDF :** Probablement une solution côté serveur comme **Puppeteer** ou une bibliothèque spécialisée (type PDFKit) pour garantir la fidélité du rendu.
*   **Base de données :** Base de données document (type **MongoDB**) ou relationnelle (PostgreSQL) pour stocker les CV de manière structurée.

## 2. Justification de la Stack Cible (Proposée)

Pour ce clone, nous avons choisi une stack moderne, rapide à déployer et scalable :

*   **Frontend : React + Vite + TypeScript**
    *   *Vite* : Offre un environnement de développement ultra-rapide.
    *   *TypeScript* : Indispensable pour gérer la complexité des modèles de données CV sans erreurs.
*   **Styling : Tailwind CSS**
    *   Permet une personnalisation rapide des modèles de CV.
    *   Facilite le design responsive du tableau de bord et de l'éditeur.
*   **Gestion d'État : Zustand**
    *   Plus léger que Redux, idéal pour synchroniser le formulaire et l'aperçu en temps réel.
*   **Backend : Firebase (Firestore + Auth + Storage)**
    *   *Auth* : Gestion simplifiée des comptes (email/password).
    *   *Firestore* : Base de données temps réel parfaite pour la sauvegarde automatique.
    *   *Storage* : Pour stocker les photos de profil.
*   **PDF : jsPDF + html2canvas**
    *   Permet une génération de PDF côté client, réduisant la charge serveur et offrant un téléchargement instantané.
*   **Drag & Drop : @dnd-kit**
    *   La meilleure bibliothèque React pour le réordonnancement des sections.
