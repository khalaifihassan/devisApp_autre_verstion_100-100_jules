import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth } from './firebase';

export const authService = {
  async signUp(email: string, pass: string) {
    return createUserWithEmailAndPassword(auth, email, pass);
  },

  async logIn(email: string, pass: string) {
    return signInWithEmailAndPassword(auth, email, pass);
  },

  async logOut() {
    return signOut(auth);
  },

  onAuthChange(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, callback);
  }
};
