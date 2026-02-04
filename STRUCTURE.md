# Structure du Projet - CV Builder Clone

L'architecture suit les principes de modularité et de séparation des préoccupations.

## Arborescence

```text
src/
├── assets/             # Images, logos, icônes statiques
├── components/         # Composants réutilisables
│   ├── forms/          # Champs de formulaire (Input, Select, etc.)
│   ├── layout/         # Header, Footer, Sidebar
│   ├── ui/              # Composants UI de base (Boutons, Modales)
│   └── shared/         # Composants partagés entre templates
├── hooks/              # Hooks personnalisés (useAuth, useLocalStorage, etc.)
├── pages/              # Pages de l'application
│   ├── Home/           # Page d'accueil
│   ├── Editor/         # Page principale d'édition du CV
│   ├── Dashboard/      # Gestion des CV enregistrés
│   └── Auth/           # Connexion et Inscription
├── services/           # Logique métier et appels API (Firebase)
│   ├── firebase.ts     # Configuration Firebase
│   └── resumeService.ts # CRUD pour les CV
├── store/              # Gestion d'état avec Zustand
│   └── useResumeStore.ts
├── styles/             # Fichiers CSS globaux et thèmes Tailwind
├── templates/          # Définition des 7 modèles de CV
│   ├── Modern.tsx
│   ├── Professional.tsx
│   ├── Minimalist.tsx
│   ├── Creative.tsx
│   ├── Student.tsx
│   ├── Tech.tsx
│   └── Classic.tsx
├── types/              # Définitions TypeScript
└── utils/              # Fonctions utilitaires (formatage, PDF, etc.)
```

## Responsabilités des Modules

- **Store (Zustand) :** Source de vérité unique pour les données du CV en cours d'édition.
- **Templates :** Composants React purs qui reçoivent les données du store et les affichent.
- **Services :** Gèrent toute la communication avec Firebase, isolant le reste de l'app de la logique d'infrastructure.
- **Editor Page :** Orchestre la synchronisation entre les formulaires de saisie et le rendu du template choisi.
