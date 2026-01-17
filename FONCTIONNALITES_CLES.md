# Étape 6 : Fonctionnalités Clés

Ce document décrit les fonctionnalités essentielles à implémenter pour le clone fonctionnel de CV.fr.

## 1. Création et Édition de CV via Formulaire

*   **Description :** Le cœur de l'application. L'utilisateur doit pouvoir remplir des champs de formulaire pour chaque section de son CV (informations personnelles, expériences, formations, compétences, etc.).
*   **Implémentation :**
    *   Utiliser `React Hook Form` pour gérer l'état, la validation et la soumission des formulaires.
    *   Le formulaire sera divisé en sections claires et intuitives.
    *   Possibilité d'ajouter, de supprimer et de réorganiser des entrées (ex: plusieurs expériences professionnelles). La fonctionnalité de Drag & Drop avec `@dnd-kit` sera utilisée ici pour la réorganisation.

## 2. Aperçu en Temps Réel

*   **Description :** L'utilisateur doit voir une prévisualisation de son CV se mettre à jour instantanément à chaque modification dans le formulaire.
*   **Implémentation :**
    *   L'interface sera divisée en deux panneaux : le formulaire d'édition à gauche et l'aperçu du CV à droite.
    *   L'état du formulaire (géré par `React Hook Form` et stocké dans `Zustand`) sera passé en props au composant d'aperçu.
    *   Le composant d'aperçu (`CvPreview`) sélectionnera le modèle de CV (`template`) approprié et affichera les données. À chaque frappe dans le formulaire, l'état se met à jour, provoquant un re-rendu de l'aperçu.

## 3. Sauvegarde Cloud

*   **Description :** Les utilisateurs connectés doivent pouvoir sauvegarder leur CV pour y accéder plus tard depuis n'importe quel appareil.
*   **Implémentation :**
    *   Un bouton "Sauvegarder" déclenchera une fonction du `cvService`.
    *   Cette fonction enverra les données du CV (depuis le store `Zustand`) à Firestore.
    *   Les CV seront stockés dans la sous-collection `cvs` du document de l'utilisateur (`/users/{userId}/cvs/{cvId}`).
    *   Une indication visuelle (ex: "Sauvegardé ✓") confirmera le succès de l'opération.

## 4. Duplication de CV

*   **Description :** Permettre à un utilisateur de créer une copie d'un CV existant pour l'adapter rapidement à une nouvelle offre d'emploi.
*   **Implémentation :**
    *   Dans le tableau de bord de l'utilisateur, chaque CV listé aura une option "Dupliquer".
    *   Cette action lira les données du CV original depuis Firestore, créera un nouvel ID de CV, et sauvegardera les données dans un nouveau document Firestore avec un titre modifié (ex: "Copie de Mon CV").

## 5. Export PDF

*   **Description :** L'utilisateur doit pouvoir télécharger une version PDF de haute qualité de son CV.
*   **Implémentation :**
    *   Un bouton "Télécharger en PDF" sera présent.
    *   Au clic, la bibliothèque `html2canvas` prendra une "capture d'écran" du composant React d'aperçu du CV.
    *   L'image générée sera ensuite convertie en document PDF par `jsPDF`.
    *   Le fichier PDF sera ensuite proposé au téléchargement directement dans le navigateur.

## 6. Mode Invité vs Compte Utilisateur

*   **Description :** L'application doit être utilisable sans inscription, tout en incitant à la création de compte pour bénéficier de la sauvegarde cloud.

### a. Mode Invité
*   **Implémentation :**
    *   Par défaut, un nouvel utilisateur est en "mode invité".
    *   Il peut créer un CV complet et le télécharger en PDF.
    *   L'état du CV est stocké localement, soit dans le store `Zustand`, soit en plus dans le `localStorage` du navigateur pour une persistance simple (revenir sur le site et retrouver son travail non sauvegardé).
    *   Des messages inciteront à créer un compte pour ne pas perdre le travail.

### b. Compte Utilisateur
*   **Implémentation :**
    *   L'utilisateur peut s'inscrire ou se connecter via email/mot de passe en utilisant `Firebase Auth`.
    *   Une fois connecté, il accède à un tableau de bord (`DashboardPage`) listant tous ses CV sauvegardés.
    *   La fonctionnalité de sauvegarde cloud est activée.
    *   Lors de la connexion, si un CV était en cours d'édition en mode invité, l'application proposera de le sauvegarder sur le compte.
