# Structure du Projet - CV Builder Clone

```text
cv-builder-clone/
├── src/
│   ├── assets/              # Images, icônes, polices
│   ├── components/          # Composants UI
│   │   ├── common/          # Button, Input, Card, etc.
│   │   ├── editor/          # Sections du formulaire (Expérience, Formation, etc.)
│   │   ├── preview/         # Composant de rendu global du CV
│   │   └── layout/          # Navbar, Sidebar, Page wrappers
│   ├── i18n/                # Configuration et fichiers de traduction
│   ├── pages/               # Pages principales (Home, Editor, Dashboard, Auth)
│   ├── services/            # Logique externe (Firebase, PDF, Auth)
│   ├── store/               # État global avec Zustand
│   ├── templates/           # Modèles de CV (Moderne, Tech, etc.)
│   │   ├── components/      # Sous-composants spécifiques aux templates
│   │   └── models/          # Définition des 7 modèles
│   ├── types/               # Définitions TypeScript
│   └── utils/               # Fonctions utilitaires (date formatting, etc.)
├── firebase.rules           # Règles de sécurité Firestore
├── tailwind.config.js       # Configuration Tailwind
└── tsconfig.json            # Configuration TypeScript
```

## Responsabilités des Modules
- **Templates :** Reçoivent les données du CV en props et s'occupent uniquement du rendu visuel A4.
- **Store :** Point unique de vérité pour les données du CV en cours d'édition.
- **Editor :** Gère la saisie utilisateur et met à jour le store.
- **Services :** Abstraction de Firebase et de la génération PDF.
