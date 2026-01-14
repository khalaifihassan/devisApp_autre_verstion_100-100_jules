// src/config/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// La configuration Firebase est chargée depuis les variables d'environnement
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Vérification pour s'assurer que les variables d'environnement sont bien chargées
if (!firebaseConfig.apiKey) {
  console.error("Erreur: Les variables d'environnement Firebase ne sont pas configurées.");
  console.error("Veuillez créer un fichier .env.local et y ajouter vos clés Firebase.");
}

// Initialiser Firebase
const app = initializeApp(firebaseConfig);

// Exporter les instances des services Firebase pour les utiliser dans l'application
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
