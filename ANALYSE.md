# Analyse Technique - Clone CV.fr

## 1. Introduction
L'objectif est de créer un clone fonctionnel du site CV.fr. Ce site permet aux utilisateurs de créer, personnaliser et exporter des CV au format PDF de manière intuitive.

## 2. Stack Technique de CV.fr (Déduite)
- **Frontend :** Next.js / React (SSR pour le SEO).
- **Styling :** Tailwind CSS ou Styled Components.
- **Backend :** Node.js avec une base de données relationnelle ou NoSQL.
- **Génération PDF :** Puppeteer (Server-side) ou solutions hybrides.

## 3. Stack Cible pour le Clone
- **Framework :** React + Vite (Rapidité et modernité).
- **Styles :** Tailwind CSS (Flexibilité et design system).
- **État :** Zustand (Léger et performant pour l'éditeur).
- **Formulaires :** React Hook Form (Validation et performance).
- **Animations :** Framer Motion.
- **Backend :** Firebase (Auth, Firestore, Storage).
- **PDF :** jsPDF + html2canvas (Génération côté client).
- **Drag & Drop :** dnd-kit.
- **i18n :** react-i18next.

## 4. Points Clés de l'Architecture
- **Modularité des Templates :** Séparation claire entre les données du CV et le rendu visuel.
- **Aperçu Temps Réel :** Synchronisation entre le formulaire et la prévisualisation via Zustand.
- **Persistance :** Sauvegarde automatique dans Firestore pour les utilisateurs connectés, LocalStorage pour les invités.
