# Analyse Technique - Clone CV.fr

## 1. Stack Probable de CV.fr
D'après l'analyse du site original, voici la stack la plus probable :
- **Frontend** : React ou Next.js (pour le SEO et la fluidité de l'éditeur).
- **Backend** : Node.js (Express) ou Ruby on Rails.
- **Base de données** : PostgreSQL ou MongoDB.
- **Hébergement** : AWS ou Heroku.
- **Export PDF** : Solution côté serveur type Puppeteer ou solution payante API.

## 2. Justification des choix pour notre Clone
Notre stack est optimisée pour la rapidité de développement, la scalabilité et le coût (gratuit pour un usage local/modéré).

- **React + Vite** : Standard de l'industrie pour les SPA performantes. Vite offre un rechargement à chaud ultra-rapide indispensable pour l'édition en temps réel.
- **Tailwind CSS** : Permet une personnalisation totale des modèles de CV sans écrire de CSS complexe.
- **Zustand** : Gestion d'état ultra-légère et performante pour synchroniser l'éditeur et l'aperçu.
- **Firebase** :
    - **Auth** : Gestion sécurisée des comptes sans backend complexe.
    - **Firestore** : Base de données temps réel pour la sauvegarde automatique.
    - **Storage** : Stockage des photos de profil.
- **html2canvas + jspdf** : Export PDF côté client pour éviter les coûts de serveur.

## 3. Stack Cible
- **Frontend** : React 18, TypeScript, Tailwind CSS, Framer Motion.
- **Backend** : Firebase Suite.
- **State** : Zustand.
- **Formulaires** : React Hook Form + Zod.
- **i18n** : i18next.
