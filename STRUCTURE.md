# Structure du Projet

L'architecture suit une approche modulaire pour séparer la logique métier, l'état global et les composants d'interface.

## Arborescence

```text
src/
├── components/         # Composants réutilisables
│   ├── ui/             # Boutons, Inputs, Modales (shadcn-like)
│   ├── layout/         # Navbar, Footer, Sidebar
│   ├── editor/         # Sections de l'éditeur de CV (Formulaires)
│   └── dashboard/      # Liste des CV, Cartes de prévisualisation
├── pages/              # Pages principales de l'application
│   ├── Home.tsx        # Page d'accueil
│   ├── Login.tsx       # Connexion
│   ├── Register.tsx    # Inscription
│   ├── Dashboard.tsx   # Gestion des CV de l'utilisateur
│   └── Editor.tsx      # L'éditeur de CV (Formulaire + Preview)
├── services/           # Logique externe et APIs
│   ├── firebase.ts     # Initialisation Firebase
│   ├── auth.ts         # Fonctions d'authentification
│   ├── cvService.ts    # CRUD pour les CV sur Firestore
│   └── pdfService.ts   # Logique de génération PDF
├── store/              # Gestion de l'état global (Zustand)
│   └── useCVStore.ts   # Données du CV en cours d'édition
├── templates/          # Les 7 modèles de CV
│   ├── Modern.tsx
│   ├── Professional.tsx
│   ├── Minimalist.tsx
│   ├── Creative.tsx
│   ├── Student.tsx
│   ├── Tech.tsx
│   └── Classic.tsx
├── types/              # Définitions TypeScript
│   └── cv.ts           # Interfaces pour les données du CV
├── i18n/               # Internationalisation
│   ├── config.ts
│   └── locales/        # Fichiers JSON de traduction (fr/en)
├── App.tsx             # Routage et Providers
└── main.tsx            # Point d'entrée
```

## Responsabilités des Modules

- **Templates** : Composants purs recevant les données du CV et les affichant selon un style spécifique.
- **Store** : Source de vérité unique pour le CV. Toute modification dans l'éditeur met à jour le store, qui déclenche la mise à jour de la Preview.
- **Services** : Isoler les appels à Firebase et la logique complexe comme la conversion HTML vers PDF.
- **Components/Editor** : Découpage par onglets (Infos, Expériences, Éducation, Compétences) pour une maintenance facilitée.
