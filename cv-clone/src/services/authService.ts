import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../config/firebase";

export const authService = {
  register: (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  },
  login: (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  },
  logout: () => {
    return signOut(auth);
  },
};
