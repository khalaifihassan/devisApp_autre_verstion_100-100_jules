# CV Builder - Clone Fonctionnel de CV.fr

Ce projet est un clone fonctionnel du site CV.fr, conçu avec une architecture moderne et scalable.

## 🚀 Fonctionnalités
- **Éditeur de CV Intuitif** : Formulaires dynamiques avec `react-hook-form`.
- **7 Modèles de CV** : Moderne, Professionnel, Minimaliste, Créatif, Étudiant, Tech, Classique.
- **Aperçu en Temps Réel** : Visualisez vos changements instantanément.
- **Drag & Drop** : Réorganisez vos expériences et formations facilement.
- **Persistance Cloud** : Sauvegardez vos CV sur Firebase (Firestore + Auth).
- **Export PDF** : Générez des PDF de haute qualité directement depuis votre navigateur.
- **Multilingue** : Support complet Français et Anglais.

## 🛠 Stack Technique
- **Frontend** : React, Vite, TypeScript, Tailwind CSS.
- **État** : Zustand.
- **Formulaires** : React Hook Form.
- **Backend** : Firebase (Authentication, Firestore).
- **Animations** : Framer Motion.
- **PDF** : jsPDF + html2canvas.

## 📦 Installation en Local

1. **Cloner le projet** :
```bash
git clone <url-du-repo>
cd cv-builder-clone
```

2. **Installer les dépendances** :
```bash
npm install
```

3. **Configuration Firebase** :
Suivez les instructions détaillées dans [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) pour créer votre projet et configurer vos clés dans un fichier `.env`.

4. **Lancer le projet** :
```bash
npm run dev
```
Accédez à `http://localhost:5173`.

## 🧪 Tests et Build
- **Build de production** : `npm run build`
- **Lancer les tests (si configurés)** : `npm test`

---
Projet réalisé avec ❤️ par Jules.
