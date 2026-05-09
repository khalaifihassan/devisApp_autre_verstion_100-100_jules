# Structure du Projet CV Builder

Arborescence complète du projet et responsabilités de chaque module.

```text
src/
├── components/         # Composants React réutilisables
│   ├── ui/             # Composants de base (Button, Input, Card)
│   ├── editor/         # Sections de l'éditeur (Forms, Preview)
│   ├── layout/         # Navigation, Header, Footer
│   └── dashboard/      # Liste des CV, Actions
├── i18n/               # Configuration de l'internationalisation
├── pages/              # Pages principales (Auth, Dashboard, Editor)
├── services/           # Logique externe (Firebase, PDF Export)
├── store/              # État global (Zustand)
├── templates/          # Modèles de CV (Moderne, Tech, etc.)
├── types/              # Définitions TypeScript
├── utils/              # Fonctions utilitaires (date, formatage)
└── App.tsx             # Configuration des routes
```

## Responsabilités

- **Store (`store/`)** : Source de vérité unique pour les données du CV en cours d'édition.
- **Templates (`templates/`)** : Composants purement visuels qui reçoivent les données du store et les affichent dans un format A4.
- **Services (`services/`)** : Isolation des appels API (Firestore, Auth) et de la génération lourde (PDF).
- **Editor (`components/editor/`)** : Gère la saisie utilisateur et synchronise les données avec le store en temps réel.
