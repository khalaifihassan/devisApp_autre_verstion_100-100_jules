# CV Builder - Clone de CV.fr

Bienvenue sur le projet **CV Builder**, un clone fonctionnel du site CV.fr conçu pour une utilisation locale, avec une architecture moderne, scalable et propre.

## 🚀 Fonctionnalités Clés

- **Création de CV** : Interface intuitive via formulaires dynamiques.
- **7 Modèles de CV** : Moderne, Professionnel, Minimaliste, Créatif, Étudiant, Tech, Classique.
- **Aperçu en Temps Réel** : Visualisez instantanément vos modifications sur le template choisi.
- **Gestion Cloud (Firebase)** : Sauvegarde automatique, duplication et suppression de CV.
- **Export PDF** : Téléchargement instantané au format PDF haute résolution.
- **Multilingue** : Support initial pour le Français et l'Anglais (i18next).

## 🛠 Stack Technique

- **Frontend** : React + Vite, Tailwind CSS, Framer Motion.
- **Gestion d'État** : Zustand.
- **Persistence & Backend** : Firebase (Firestore, Auth, Storage).
- **Génération PDF** : jsPDF + html2canvas.
- **Drag & Drop** : dnd-kit.

## 📁 Documentation Complète

Pour approfondir le projet, consultez les documents suivants :

1.  [**Analyse Technique**](ANALYSE.md) : Pourquoi avoir choisi cette stack et comparaison avec CV.fr.
2.  [**Structure du Projet**](STRUCTURE.md) : Détail de l'arborescence et des responsabilités des modules.
3.  [**Guide de Configuration Firebase**](GUIDE_FIREBASE.md) : Étape par étape pour configurer votre propre backend Firebase.
4.  [**Guide de Lancement Local**](GUIDE_LANCEMENT.md) : Installation des dépendances et commandes pour démarrer.

## 🚀 Démarrage Rapide

```bash
npm install
# Configurez votre .env.local avec vos clés Firebase
npm run dev
```

---
*Ce projet a été réalisé par un architecte logiciel senior avec un souci constant de qualité de code et de maintenabilité.*
