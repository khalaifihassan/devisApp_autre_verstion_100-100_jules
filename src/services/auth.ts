import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User
} from "firebase/auth";
import { auth } from "./firebase";
export { auth };

export const signUp = (email: string, pass: string) =>
  createUserWithEmailAndPassword(auth, email, pass);

export const logIn = (email: string, pass: string) =>
  signInWithEmailAndPassword(auth, email, pass);

export const logOut = () => signOut(auth);

export const subscribeToAuthChanges = (callback: (user: User | null) => void) =>
  onAuthStateChanged(auth, callback);
