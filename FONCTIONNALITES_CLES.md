# Étape 6 – Fonctionnalités Clés

Ce document décrit les fonctionnalités essentielles du clone de CV.fr et donne un aperçu de leur implémentation technique.

## 1. Création de CV via formulaire

-   **Description** : L'utilisateur remplit un formulaire structuré (informations personnelles, expérience, formation, etc.) pour créer ou modifier son CV.
-   **Implémentation technique** :
    -   **Formulaires** : Utilisation de `react-hook-form` pour une gestion performante et robuste des formulaires (validation, état, soumission).
    -   **Composants** : Chaque section du CV (ex: `ExperienceForm`, `EducationForm`) est un composant React distinct.
    -   **State Management** : L'état global du CV en cours d'édition est géré par `Zustand`. Cela permet de partager les données du CV entre le formulaire et l'aperçu en temps réel sans "prop drilling".

## 2. Aperçu en temps réel

-   **Description** : Une prévisualisation du CV est affichée à côté du formulaire et se met à jour instantanément à chaque modification.
-   **Implémentation technique** :
    -   **Synchronisation** : L'aperçu (un composant React) est abonné au store `Zustand`. Dès qu'une donnée du formulaire est modifiée et mise à jour dans le store, l'aperçu se re-render automatiquement avec les nouvelles informations.
    -   **Templates** : Le composant d'aperçu charge le template de CV sélectionné (`Moderne`, `Classique`, etc.) et lui injecte les données du store.

## 3. Sauvegarde Cloud

-   **Description** : Les utilisateurs connectés peuvent sauvegarder leurs CV sur leur compte.
-   **Implémentation technique** :
    -   **Backend** : Utilisation de **Firestore**. Chaque CV est un document dans une sous-collection `cvs` de l'utilisateur. (Voir `CONNEXION_FIREBASE.md`).
    -   **Service** : Une fonction `saveCv(userId, cvData)` dans `src/services/cvService.ts` est appelée pour envoyer les données du store `Zustand` à Firestore.
    -   **Déclencheur** : La sauvegarde peut être manuelle (clic sur "Enregistrer") ou automatique (à intervalles réguliers ou après une modification).

## 4. Duplication de CV

-   **Description** : Permet à un utilisateur de créer une copie exacte d'un CV existant pour l'adapter à une nouvelle offre d'emploi, par exemple.
-   **Implémentation technique** :
    -   **Logique** :
        1.  Récupérer les données du CV à dupliquer depuis Firestore.
        2.  Créer un nouvel objet CV en copiant ces données.
        3.  Modifier le titre (ex: "Copie de mon CV").
        4.  Appeler la fonction `saveCv()` avec ce nouvel objet pour le sauvegarder comme un nouveau document dans Firestore.

## 5. Export PDF

-   **Description** : L'utilisateur peut télécharger une version PDF de son CV.
-   **Implémentation technique** :
    -   **Bibliothèques** : Combinaison de `html2canvas` et `jspdf`.
    -   **Processus** :
        1.  `html2canvas` est utilisé pour prendre une "capture d'écran" du composant React d'aperçu du CV et la convertir en une image (PNG ou JPEG).
        2.  `jspdf` est ensuite utilisé pour créer un nouveau document PDF et y insérer cette image.
    -   **Qualité** : Des ajustements sont nécessaires pour garantir que la qualité de l'image et la mise en page correspondent parfaitement au format A4.

## 6. Mode invité vs. Compte utilisateur

### a. Mode Invité

-   **Description** : Un nouvel utilisateur peut commencer à créer un CV sans avoir à s'inscrire.
-   **Implémentation technique** :
    -   **Stockage local** : Les données du CV en cours de création sont sauvegardées dans le **`localStorage`** du navigateur.
    -   **Persistance** : Le store `Zustand` est configuré avec un middleware de persistance qui synchronise automatiquement l'état du CV avec le `localStorage`.
    -   **Transition** : Si l'invité décide de créer un compte, les données du `localStorage` sont transférées vers Firestore au moment de l'inscription.

### b. Compte Utilisateur

-   **Description** : Offre la persistance des données sur plusieurs appareils et la gestion de plusieurs CV.
-   **Implémentation technique** :
    -   **Authentification** : Gérée par **Firebase Auth** (email/mot de passe).
    -   **Stockage distant** : Les données sont sauvegardées sur **Firestore**. Le `localStorage` n'est plus la source de vérité principale une fois l'utilisateur connecté.
    -   **Routing** : `react-router-dom` est utilisé pour gérer les routes protégées (ex: `/dashboard`) qui ne sont accessibles qu'aux utilisateurs authentifiés.
