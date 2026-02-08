# Structure du Projet - CV Builder Clone

## Arborescence
```text
src/
├── components/          # Composants réutilisables (Button, Input, Modal)
│   ├── editor/          # Composants spécifiques à l'éditeur de CV
│   ├── preview/         # Composants d'affichage du CV
│   └── layout/          # Navbar, Footer, Sidebar
├── pages/               # Pages principales (Home, Login, Dashboard, Editor)
├── services/            # Logique métier (Firebase, PDF, Auth)
│   ├── firebase.ts      # Configuration Firebase
│   ├── auth.ts          # Services d'authentification
│   ├── cvService.ts     # CRUD Firestore pour les CV
│   └── pdfService.ts    # Logique d'exportation PDF
├── store/               # État global avec Zustand
│   └── useCVStore.ts    # État du CV en cours d'édition
├── templates/           # Les 7 modèles de CV (React components)
├── types/               # Interfaces TypeScript
├── i18n/                # Configuration des traductions
└── hooks/               # Hooks personnalisés
```

## Responsabilités des Modules
- **templates/** : Chaque fichier est un modèle autonome recevant les données du CV et les affichant selon un style spécifique.
- **store/** : Centralise les données du CV pour permettre à l'aperçu de se mettre à jour instantanément quand l'utilisateur tape dans le formulaire.
- **services/pdfService.ts** : Capture le DOM de l'aperçu et le convertit en PDF haute qualité.
