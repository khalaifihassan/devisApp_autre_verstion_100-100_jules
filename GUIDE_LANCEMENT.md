# Guide de Lancement Local - Clone de CV.fr

Ce guide explique comment installer et lancer le projet `cv-builder-clone` sur votre machine locale.

## 1. Prérequis

- **Node.js** (version 18 ou supérieure recommandée)
- **npm** (inclus avec Node.js)
- Un compte **Firebase** (pour la persistence des données)

## 2. Installation des Dépendances

Clonez ou téléchargez le projet, puis à la racine du dossier, exécutez :

```bash
npm install
```

## 3. Configuration des Variables d'Environnement

Créez un fichier `.env.local` à la racine du projet et ajoutez vos clés Firebase (voir `GUIDE_FIREBASE.md` pour plus de détails) :

```bash
VITE_FIREBASE_API_KEY=votre_api_key
VITE_FIREBASE_AUTH_DOMAIN=votre_auth_domain
VITE_FIREBASE_PROJECT_ID=votre_project_id
VITE_FIREBASE_STORAGE_BUCKET=votre_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_messaging_sender_id
VITE_FIREBASE_APP_ID=votre_app_id
```

## 4. Commandes Utiles

### Lancer l'application en mode développement
```bash
npm run dev
```
L'application sera accessible sur `http://localhost:5173`.

### Construire l'application pour la production
```bash
npm run build
```

### Lancer le linter (Vérification du code)
```bash
npm run lint
```

## 5. Fonctionnalités Disponibles

1.  **Dashboard** : Visualisez tous vos CV enregistrés, dupliquez-les ou supprimez-les.
2.  **Éditeur de CV** :
    -   Formulaires dynamiques pour les infos personnelles, expériences, formations et compétences.
    -   Aperçu en temps réel sur la partie droite de l'écran.
    -   **Sauvegarde automatique** toutes les 3 secondes en cas de modification.
3.  **Modèles** : Changez de template instantanément (7 modèles inclus : Moderne, Professionnel, Minimaliste, Créatif, Étudiant, Tech, Classique).
4.  **Export PDF** : Téléchargez votre CV au format PDF haute résolution d'un simple clic.

## 6. Architecture du Code

Le projet est structuré de manière modulaire (voir `STRUCTURE.md`) utilisant les meilleures pratiques React modernes (Hooks, Store Zustand, Tailwind CSS).
