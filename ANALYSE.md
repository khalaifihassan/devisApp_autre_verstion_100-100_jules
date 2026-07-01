# Analyse Technique - CV.fr

## 1. Stack Probable de CV.fr
D'après l'observation des fonctionnalités et des performances du site CV.fr, voici la stack technique la plus probable :

### Frontend : React.js (ou Next.js)
- **Justification :** Le site est extrêmement réactif (SPA), ce qui indique l'utilisation d'un framework moderne. La gestion d'un éditeur complexe de CV nécessite un état applicatif robuste que React gère parfaitement.
- **SEO :** Utilisation probable de Next.js pour le rendu hybride (SSR pour les pages de destination, CSR pour l'éditeur).

### Style : Tailwind CSS ou Styled Components
- **Justification :** Le design est propre, modulaire et hautement personnalisable. Tailwind CSS est devenu le standard pour ce type de projet grâce à sa flexibilité.

### Backend : Node.js avec une base de données NoSQL
- **Justification :** La flexibilité des documents NoSQL (comme MongoDB ou Firestore) est idéale pour stocker des CV dont la structure peut varier d'un utilisateur à l'autre.

### Hébergement : AWS ou Google Cloud
- **Justification :** Pour la montée en charge et la génération de PDF côté serveur.

## 2. Stack Cible Proposée (Clone)
Pour notre clone, nous utiliserons une stack encore plus agile et moderne, optimisée pour le développement rapide et la scalabilité :

- **Frontend :** React + Vite (Rapidité de développement incomparable).
- **Style :** Tailwind CSS (Design system utilitaire).
- **Gestion d'état :** Zustand (Plus léger et simple que Redux).
- **Backend :** Firebase (BaaS complet pour Auth, Firestore et Storage).
- **Génération PDF :** jsPDF + html2canvas (Rendu fidèle du DOM).
- **Drag & Drop :** @dnd-kit (Modulaire et accessible).
