# Structure du Projet CV Builder

```text
src/
├── assets/             # Images, logos, polices
├── components/         # Composants UI réutilisables
│   ├── ui/             # Boutons, inputs, modals (base)
│   ├── editor/         # Sections du formulaire de CV
│   ├── preview/        # Conteneur de prévisualisation
│   └── layout/         # Header, Footer, Sidebar
├── hooks/              # Hooks personnalisés (auth, persistence)
├── i18n/               # Configuration et traductions (fr/en)
├── pages/              # Vues principales (Home, Login, Dashboard, Editor)
├── services/           # Logique Firebase (auth.ts, cv.ts)
├── store/              # Zustand (cvStore.ts, authStore.ts)
├── templates/          # Les 7 modèles de CV
│   ├── models/         # Composants spécifiques par modèle
│   └── TemplateWrapper.tsx # Wrapper de format A4
├── types/              # Définitions TypeScript (CVData, User)
└── utils/              # Helpers (formatage date, pdfGenerator)
```

## Responsabilités des Modules

*   **Store :** Source unique de vérité pour le CV en cours d'édition.
*   **Templates :** Composants "purs" qui reçoivent les données et les affichent selon un style spécifique.
*   **Services :** Abstraction de la complexité Firebase pour garder les composants propres.
*   **Editor :** Gère la saisie des données et met à jour le store en temps réel.
