# Structure du Projet

L'architecture suit une approche modulaire pour séparer la logique métier, les composants UI et les modèles de CV.

```text
src/
├── components/         # Composants réutilisables
│   ├── ui/             # Composants atomiques (Button, Input, etc.)
│   ├── forms/          # Formulaires spécifiques (Experience, Education)
│   └── layout/         # Composants de structure (Navbar, Sidebar)
├── pages/              # Pages principales (Dashboard, Editor, Auth)
├── services/           # Logique externe (Firebase, PDF, Auth)
├── store/              # Gestion de l'état global (Zustand)
├── templates/          # Modèles de CV (Moderne, Tech, etc.)
├── types/              # Définitions TypeScript interfaces
├── i18n/               # Configuration internationalisation
├── assets/             # Images, icônes et polices
├── hooks/              # Hooks personnalisés
└── utils/              # Fonctions utilitaires
```

## Responsabilités des Modules

*   **`store/`** : Cerveau de l'application. Stocke les données du CV en cours et synchronise les changements.
*   **`templates/`** : Chaque fichier représente un style de CV. Ils reçoivent les données du store et les affichent.
*   **`services/`** : Isole les appels API (Firebase) et la logique complexe (génération PDF).
*   **`pages/EditorPage.tsx`** : Coordonne le formulaire et l'aperçu.
