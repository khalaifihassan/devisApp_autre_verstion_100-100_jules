# Analyse Technique - Clone de CV.fr

Ce document présente l'analyse technique du site CV.fr et définit la stack cible pour notre clone fonctionnel.

## 1. Analyse de la stack probable de CV.fr

D'après l'observation des fonctionnalités et des performances du site original :

- **Frontend** : Probablement **React** ou **Next.js**. Le site est extrêmement réactif, gère des états complexes (édition en direct) et utilise une architecture de composants moderne.
- **Stylisation** : Utilisation massive de CSS moderne, possiblement **Tailwind CSS** ou des **Styled Components**, pour gérer la personnalisation dynamique des modèles (couleurs, marges).
- **Backend** : Architecture API REST ou GraphQL. Utilisation probable de **Node.js** pour sa rapidité et sa gestion des flux de données.
- **Base de données** : Probablement une base NoSQL comme **MongoDB** ou **Firestore** pour la flexibilité des schémas de données des CV (chaque utilisateur peut avoir des sections différentes).
- **Génération PDF** : Probablement une solution hybride. Prévisualisation côté client (SVG/Canvas) et génération haute définition côté serveur via **Puppeteer** ou une bibliothèque spécialisée.

## 2. Justification des choix

- **Performance** : L'utilisation d'un framework SPA (Single Page Application) est cruciale pour l'édition de CV sans rechargement de page.
- **SEO** : Bien que l'application soit un outil, les pages de modèles et de conseils bénéficient d'un rendu côté serveur (SSR) pour le référencement.
- **UX** : Le "Live Preview" nécessite une synchronisation parfaite entre l'état du formulaire et le rendu visuel.

## 3. Stack Cible (Projet actuel)

Pour notre clone, nous utilisons une stack moderne, scalable et performante :

| Composant | Technologie | Justification |
| :--- | :--- | :--- |
| **Frontend** | React + Vite | Rapidité de développement et performances optimales. |
| **Style** | Tailwind CSS | Flexibilité totale pour le design système et les modèles de CV. |
| **État Global** | Zustand | Plus léger que Redux, idéal pour synchroniser le formulaire et l'aperçu. |
| **Formulaires** | React Hook Form | Gestion performante des entrées utilisateur sans re-renders inutiles. |
| **Animations** | Framer Motion | Transitions fluides pour l'expérience utilisateur. |
| **Backend** | Firebase | Solution "Serverless" complète (Auth, DB, Storage) facilitant le déploiement. |
| **PDF** | jsPDF + html2canvas | Génération PDF côté client pour une réponse instantanée. |
| **Drag & Drop** | dnd-kit | Réorganisation facile des sections du CV (Expériences, Compétences). |
| **i18n** | i18next | Support multilingue natif (Français/Anglais). |
