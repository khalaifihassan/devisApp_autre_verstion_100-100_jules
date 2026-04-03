# Structure du Projet - CV Builder Clone

L'architecture est pensée pour être modulaire, permettant l'ajout facile de nouveaux modèles de CV.

```text
src/
├── components/          # Composants réutilisables
│   ├── ui/             # Composants de base (Boutons, Inputs, etc.)
│   ├── layout/         # Navbar, Footer, Sidebar
│   ├── editor/         # Sections spécifiques de l'éditeur
│   └── dashboard/      # Composants liés à la gestion des CV
├── pages/              # Pages principales (Routes)
│   ├── Home.tsx        # Landing page
│   ├── Login.tsx       # Authentification
│   ├── Dashboard.tsx   # Gestion des CV
│   └── Editor.tsx      # L'éditeur de CV central
├── services/           # Logique métier et API
│   ├── firebase.ts     # Configuration Firebase
│   ├── auth.ts         # Services d'authentification
│   ├── cvService.ts    # CRUD Firestore pour les CV
│   └── pdfService.ts   # Logique de génération PDF
├── store/              # Gestion d'état global
│   └── useCVStore.ts   # État du CV en cours d'édition
├── templates/          # Modèles de CV (Cœur du projet)
│   ├── TemplateWrapper.tsx # Conteneur A4 partagé
│   ├── Modern.tsx
│   ├── Professional.tsx
│   └── ...
├── types/              # Définitions TypeScript
│   └── index.ts
├── i18n/               # Internationalisation
│   └── config.ts
└── App.tsx             # Routage et Providers
```

## Responsabilités des Modules

- **Templates** : Chaque fichier représente une structure visuelle. Ils reçoivent les données du CV en props et les affichent dans un format A4.
- **Store (Zustand)** : Centralise les données du CV pour permettre l'aperçu en temps réel sans passer par des props complexes.
- **Services** : Isoler la logique Firebase et PDF pour faciliter la maintenance ou le changement de backend à l'avenir.
