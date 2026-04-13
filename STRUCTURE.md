# Structure du Projet - CV Builder Clone

L'architecture est pensée pour la modularité, permettant d'ajouter facilement de nouveaux modèles de CV.

## Arborescence

```text
src/
├── assets/             # Images, logos, polices
├── components/         # Composants React réutilisables
│   ├── ui/             # Composants atomiques (Button, Input, Card)
│   ├── editor/         # Sections du formulaire (PersonalInfo, Experience, etc.)
│   ├── preview/        # Composant d'aperçu en temps réel
│   ├── layout/         # Header, Footer, Sidebar
│   └── dashboard/      # Composants spécifiques au tableau de bord
├── i18n/               # Configuration i18next et traductions
├── pages/              # Pages principales (Login, Dashboard, Editor)
├── services/           # Logique métier et API
│   ├── firebase.ts     # Initialisation Firebase
│   ├── auth.ts         # Fonctions d'authentification
│   ├── cvService.ts    # CRUD Firestore pour les CV
│   └── pdfService.ts   # Logique de génération PDF
├── store/              # État global avec Zustand
│   └── useCVStore.ts
├── templates/          # Modèles de CV (7 variantes minimum)
│   ├── TemplateWrapper.tsx # Conteneur A4 et styles communs
│   ├── Moderne.tsx
│   ├── Professionnel.tsx
│   ├── Minimaliste.tsx
│   ├── Creatif.tsx
│   ├── Etudiant.tsx
│   ├── Tech.tsx
│   └── Classique.tsx
├── types/              # Interfaces TypeScript
│   └── cv.ts
└── utils/              # Fonctions utilitaires (formatage, helpers)
```

## Responsabilités des Modules

- **Store (Zustand)** : Source de vérité unique pour les données du CV en cours d'édition.
- **Templates** : Composants purement visuels qui reçoivent les données et les affichent selon un design spécifique.
- **Editor** : Gère la saisie utilisateur et met à jour le store en temps réel.
- **Services** : Isoler les appels aux services externes (Firebase, PDF) pour faciliter la maintenance et les tests.
