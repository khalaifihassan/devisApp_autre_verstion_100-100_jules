# Structure du Projet - Clone de CV.fr

Ce document présente l'organisation modulaire du code source pour garantir la maintenabilité et l'évolutivité.

## 1. Arborescence du Dossier `src/`

```text
src/
├── components/          # Composants réutilisables (atomes, molécules)
│   ├── ui/              # Composants UI de base (boutons, inputs, modals)
│   ├── editor/          # Composants spécifiques à l'éditeur de CV
│   └── shared/          # Composants partagés (Navbar, Footer, Layout)
├── pages/               # Pages de l'application (Routes)
│   ├── Home.tsx         # Page d'accueil (Landing page)
│   ├── Dashboard.tsx    # Gestion des CV de l'utilisateur
│   ├── Editor.tsx       # L'éditeur de CV principal
│   ├── Login.tsx        # Connexion utilisateur
│   └── Register.tsx     # Inscription utilisateur
├── services/            # Services de données et logique métier (Backend/Firebase)
│   ├── firebase.ts      # Initialisation de Firebase
│   ├── auth.ts          # Authentification (Sign up, Sign in, Log out)
│   ├── cvService.ts     # CRUD pour les CV (Save, Fetch, Delete)
│   └── pdfService.ts    # Génération et export PDF
├── store/               # Gestion d'état global avec Zustand
│   └── useCVStore.ts    # Store central (Données du CV, UI state, User state)
├── templates/           # Les 7 modèles de CV (Composants de rendu)
│   ├── index.ts         # Export centralisé des templates
│   ├── Moderne.tsx      # Modèle 1
│   ├── Professionnel.tsx # Modèle 2
│   ├── Minimaliste.tsx  # Modèle 3
│   ├── Creatif.tsx      # Modèle 4
│   ├── Etudiant.tsx     # Modèle 5
│   ├── Tech.tsx         # Modèle 6
│   └── Classique.tsx    # Modèle 7
├── types/               # Définitions TypeScript (Interfaces, Enums)
│   └── cv.ts            # Modèle de données d'un CV
├── i18n/                # Internationalisation (fr/en)
│   └── config.ts        # Configuration i18next
├── utils/               # Fonctions utilitaires (formatage date, helpers)
├── assets/              # Images, icônes, styles globaux
├── App.tsx              # Point d'entrée de l'application (Routes)
└── main.tsx             # Point de montage React
```

## 2. Responsabilités des Modules

- **`src/types/cv.ts`** : Le contrat de données unique. Toutes les parties de l'application (formulaire, store, templates) utilisent ce schéma pour garantir la cohérence.
- **`src/store/useCVStore.ts`** : Le cerveau de l'application. Il contient les données du CV en cours d'édition et les méthodes pour les mettre à jour (Zustand).
- **`src/templates/`** : Chaque template est un composant de rendu pur qui reçoit les données du CV et les affiche selon son propre style.
- **`src/services/`** : Abstraction totale du backend. Si nous devions changer Firebase pour une API REST, seuls ces fichiers seraient modifiés.
- **`src/pages/Editor.tsx`** : Orchestration entre le formulaire (Input) et l'aperçu (Output/Templates).

## 3. Flux de Données

1. L'utilisateur saisit des informations dans `Editor.tsx`.
2. `Editor.tsx` met à jour le `CVStore`.
3. Le composant d'aperçu (Preview) écoute les changements du `CVStore`.
4. Le template sélectionné est rendu instantanément avec les nouvelles données.
5. Une fonction de `auto-save` déclenche périodiquement `cvService.ts` pour persister dans Firestore.
6. L'utilisateur clique sur "Exporter PDF", ce qui appelle `pdfService.ts` pour transformer le DOM en document PDF.
