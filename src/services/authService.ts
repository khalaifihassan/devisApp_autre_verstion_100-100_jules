import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { auth } from './firebase';

export const signUp = (email: string, pass: string) =>
  createUserWithEmailAndPassword(auth, email, pass);

export const logIn = (email: string, pass: string) =>
  signInWithEmailAndPassword(auth, email, pass);

export const logOut = () => signOut(auth);

export { auth };
