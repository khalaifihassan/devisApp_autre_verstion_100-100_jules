import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from "firebase/auth";
import { auth, db } from "../config/firebase";
import { doc, setDoc } from "firebase/firestore";
import type { User } from "../types";

/**
 * Gère l'inscription d'un nouvel utilisateur.
 * @param email - L'email de l'utilisateur.
 * @param password - Le mot de passe de l'utilisateur.
 * @returns L'utilisateur créé.
 */
export const register = async (email: string, password: string) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const { user } = userCredential;

  // Sauvegarde des informations utilisateur supplémentaires dans Firestore
  await setDoc(doc(db, "users", user.uid), {
    email: user.email,
    createdAt: new Date(),
  });

  return user;
};

/**
 * Gère la connexion d'un utilisateur existant.
 * @param email - L'email de l'utilisateur.
 * @param password - Le mot de passe de l'utilisateur.
 * @returns L'utilisateur connecté.
 */
export const login = (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password);
};

/**
 * Gère la déconnexion de l'utilisateur.
 * @returns Une promesse qui se résout une fois la déconnexion effectuée.
 */
export const logout = () => {
  return signOut(auth);
};

/**
 * Observe les changements d'état de l'authentification.
 * @param callback - La fonction à appeler lorsque l'état change.
 * @returns La fonction pour se désabonner de l'observateur.
 */
export const onAuthStateChange = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, (user: FirebaseUser | null) => {
    if (user) {
      const formattedUser: User = {
        uid: user.uid,
        email: user.email,
        name: user.displayName,
      };
      callback(formattedUser);
    } else {
      callback(null);
    }
  });
};
