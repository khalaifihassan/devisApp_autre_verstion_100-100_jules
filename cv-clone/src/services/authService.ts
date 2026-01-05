// src/services/authService.ts
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User
} from "firebase/auth";
import { auth } from "../config/firebase";
import { useAuthStore } from "../store/authStore";

/**
 * Signs up a new user with email and password.
 * @param email - The user's email.
 * @param password - The user's password.
 * @returns A promise that resolves with the user credential.
 */
export const signUpWithEmail = async (email: string, password: string) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    useAuthStore.getState().setUser(userCredential.user);
    return userCredential;
  } catch (error: any) {
    useAuthStore.getState().setError(error.message);
    throw error;
  }
};

/**
 * Signs in a user with email and password.
 * @param email - The user's email.
 * @param password - The user's password.
 * @returns A promise that resolves with the user credential.
 */
export const signInWithEmail = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    useAuthStore.getState().setUser(userCredential.user);
    return userCredential;
  } catch (error: any) {
    useAuthStore.getState().setError(error.message);
    throw error;
  }
};

/**
 * Signs out the current user.
 * @returns A promise that resolves when the sign out is complete.
 */
export const signOutUser = async () => {
  try {
    await signOut(auth);
    useAuthStore.getState().setUser(null);
  } catch (error: any) {
    useAuthStore.getState().setError(error.message);
    throw error;
  }
};

/**
 * Listens for authentication state changes and updates the auth store.
 * This should be called once when the application initializes.
 */
export const listenToAuthChanges = () => {
  onAuthStateChanged(auth, (user) => {
    useAuthStore.getState().setUser(user as User | null);
    useAuthStore.getState().setLoading(false);
  });
};
