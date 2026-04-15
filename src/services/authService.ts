import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User
} from 'firebase/auth';
import { auth } from './firebase';

export const authService = {
  signUp: (email: string, pass: string) =>
    createUserWithEmailAndPassword(auth, email, pass),

  logIn: (email: string, pass: string) =>
    signInWithEmailAndPassword(auth, email, pass),

  logOut: () => signOut(auth),

  onAuthChange: (callback: (user: User | null) => void) =>
    onAuthStateChanged(auth, callback)
};
