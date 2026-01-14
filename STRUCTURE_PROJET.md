# ÉTAPE 4 – STRUCTURE DU PROJET

Ce document décrit l'arborescence complète du projet, les responsabilités de chaque module, et comment les fonctionnalités clés s'y intègrent.

## 1. Arborescence du Projet

Voici la structure de dossiers et fichiers proposée pour ce projet. Elle est conçue pour être modulaire, scalable et facile à maintenir.

```
/
|-- .env.local              # Fichier pour les variables d'environnement (non versionné)
|-- .env.local.example      # Fichier d'exemple pour les variables d'environnement
|-- .gitignore              # Fichier Git pour ignorer des fichiers (node_modules, .env, etc.)
|-- index.html              # Point d'entrée HTML
|-- package.json            # Dépendances et scripts du projet
|-- postcss.config.js       # Configuration pour PostCSS (utilisé par Tailwind)
|-- tailwind.config.js      # Fichier de configuration de Tailwind CSS
|-- tsconfig.json           # Configuration TypeScript
|-- vite.config.ts          # Fichier de configuration de Vite
|-- ANALYSE_TECHNIQUE.md    # Document d'analyse (déjà créé)
|-- GUIDE_FIREBASE.md       # Guide de connexion à Firebase (à créer)
|-- README.md               # Instructions du projet (à créer)
|-- STRUCTURE_PROJET.md     # Ce document
|-- src/
|   |-- assets/             # Fichiers statiques (images, polices, etc.)
|   |-- components/         # Composants React réutilisables
|   |   |-- common/         # Composants génériques (Button, Input, Modal, etc.)
|   |   |-- layout/         # Composants de structure (Header, Footer, Sidebar)
|   |   |-- cv/             # Composants spécifiques à l'édition de CV (CvForm, CvPreview)
|   |   |-- templates/      # Composants pour chaque modèle de CV
|   |       |-- Moderne.tsx
|   |       |-- Professionnel.tsx
|   |       |-- ... (les 7 modèles)
|   |
|   |-- config/             # Fichiers de configuration de l'application
|   |   |-- firebase.ts     # Configuration de l'initialisation de Firebase
|   |   |-- i18n.ts         # Configuration de l'internationalisation
|   |
|   |-- hooks/              # Hooks React personnalisés (ex: useAuth, useCvData)
|   |-- pages/              # Composants correspondant aux routes de l'application
|   |   |-- HomePage.tsx
|   |   |-- EditorPage.tsx
|   |   |-- LoginPage.tsx
|   |   |-- RegisterPage.tsx
|   |   |-- DashboardPage.tsx
|   |
|   |-- services/           # Logique métier, communication avec les APIs (Firebase)
|   |   |-- authService.ts  # Fonctions liées à l'authentification (login, logout, etc.)
|   |   |-- cvService.ts    # Fonctions CRUD pour les CV (create, read, update, delete)
|   |
|   |-- store/              # Gestion de l'état global avec Zustand
|   |   |-- useCvStore.ts   # Store pour les données du CV en cours d'édition
|   |   |-- useUserStore.ts # Store pour les informations de l'utilisateur connecté
|   |
|   |-- types/              # Définitions des types TypeScript (ex: CvData, User)
|   |   |-- index.ts
|   |
|   |-- utils/              # Fonctions utilitaires (ex: formatters, validators)
|   |-- App.tsx             # Composant racine de l'application (gère le routing)
|   |-- main.tsx            # Point d'entrée de l'application React
|   |-- index.css           # Fichier CSS global (avec les imports Tailwind)
```

## 2. Responsabilités des Modules

*   **`src/components`** : C'est le cœur de l'interface utilisateur. La séparation entre `common`, `layout`, et `cv` permet de bien organiser les composants par leur fonction. Le dossier `templates` est crucial : chaque fichier y représente un modèle de CV. C'est un composant React qui prend les données du CV en entrée et les affiche selon sa mise en page spécifique.
*   **`src/config`** : Centralise la configuration des services externes comme Firebase ou i18next, ce qui rend l'application plus facile à maintenir.
*   **`src/hooks`** : Pour encapsuler de la logique réutilisable, notamment pour interagir avec le `store` ou gérer des effets complexes. `useAuth` pourrait, par exemple, fournir l'état actuel de l'utilisateur (connecté ou non) à n'importe quel composant.
*   **`src/pages`** : Chaque page de l'application (accessible via une URL) est un composant. Ces composants assemblent les plus petits composants des dossiers `layout` et `components` pour créer une vue complète.
*   **`src/services`** : C'est la couche de communication avec le backend (Firebase). Toute la logique d'appel à Firestore (sauvegarder un CV) ou à Firebase Auth (créer un compte) est isolée ici. Cela découple la logique métier de l'interface utilisateur.
*   **`src/store`** : Gère l'état global de l'application. `useCvStore` contiendra toutes les informations du CV en cours de modification (nom, prénom, expériences, etc.) et les mettra à jour en temps réel. `useUserStore` stockera les données de l'utilisateur connecté.
*   **`src/types`** : L'utilisation de TypeScript nous oblige à définir des types clairs. Ce dossier centralise toutes les interfaces et types personnalisés pour garantir la cohérence des données à travers l'application.

## 3. Intégration des Fonctionnalités Clés

*   **Modèles de CV** : Dans `EditorPage.tsx`, on aura un sélecteur de modèle. En fonction du choix de l'utilisateur, le composant de prévisualisation (`CvPreview`) chargera dynamiquement le composant correspondant depuis `src/components/templates`. Tous les modèles recevront les mêmes données depuis `useCvStore`, assurant une commutation transparente.
*   **Personnalisation (Couleurs, Polices)** : Les options de personnalisation seront stockées dans `useCvStore`. Les composants de template seront conçus pour utiliser ces valeurs (ex: `style={{ color: cvStore.theme.primaryColor }}`).
*   **Aperçu en temps réel** : La page d'édition (`EditorPage.tsx`) sera divisée en deux : le formulaire (`CvForm`) et l'aperçu (`CvPreview`). Chaque modification dans le formulaire mettra à jour le store Zustand (`useCvStore`) via ses fonctions d'action. Comme le composant `CvPreview` est abonné à ce store, il se mettra à jour automatiquement et instantanément.
*   **Sauvegarde Cloud** : Un bouton "Sauvegarder" dans l'éditeur appellera une fonction (ex: `handleSave`) qui récupérera l'état actuel depuis `useCvStore` et l'enverra à `cvService.updateCv(cvData)`. Ce service se chargera de la communication avec Firestore.
*   **Export PDF** : Un bouton "Exporter PDF" déclenchera une fonction qui utilisera `html2canvas` pour capturer l'élément DOM du `CvPreview` et `jspdf` pour l'insérer dans un PDF et lancer le téléchargement.
*   **Authentification et Mode Invité** : Le composant `App.tsx` utilisera le hook `useAuth` pour vérifier si un utilisateur est connecté. Si non, certaines fonctionnalités comme la sauvegarde cloud seront désactivées (Mode Invité). Les routes vers le `DashboardPage` seront protégées. L'état du mode invité permettra de sauvegarder le CV en cours dans le `localStorage` du navigateur.
