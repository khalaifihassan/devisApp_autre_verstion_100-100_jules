import {
  collection,
  addDoc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  doc,
  deleteDoc,
  DocumentReference,
} from "firebase/firestore";
import { db } from "../config/firebase";
import type { Cv } from "../types";

/**
 * Sauvegarde un nouveau CV pour un utilisateur.
 * @param userId - L'ID de l'utilisateur.
 * @param cvData - Les données du CV à sauvegarder.
 * @returns Le document de CV créé.
 */
export const saveCv = async (
  userId: string,
  cvData: Partial<Cv>
): Promise<DocumentReference> => {
  const cvsCollectionRef = collection(db, "users", userId, "cvs");
  return await addDoc(cvsCollectionRef, {
    ...cvData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
};

/**
 * Récupère tous les CVs d'un utilisateur.
 * @param userId - L'ID de l'utilisateur.
 * @returns Une liste des CVs de l'utilisateur.
 */
export const getUserCvs = async (userId: string): Promise<Cv[]> => {
  const cvsCollectionRef = collection(db, "users", userId, "cvs");
  const snapshot = await getDocs(query(cvsCollectionRef));

  return snapshot.docs.map(
    (doc) =>
      ({
        id: doc.id,
        ...doc.data(),
      } as Cv)
  );
};

/**
 * Met à jour un CV existant.
 * @param userId - L'ID de l'utilisateur.
 * @param cvId - L'ID du CV à mettre à jour.
 * @param updatedData - Les nouvelles données pour le CV.
 */
export const updateCv = (
  userId: string,
  cvId: string,
  updatedData: Partial<Cv>
): Promise<void> => {
  const cvDocRef = doc(db, "users", userId, "cvs", cvId);
  return updateDoc(cvDocRef, {
    ...updatedData,
    updatedAt: serverTimestamp(),
  });
};

/**
 * Supprime un CV.
 * @param userId - L'ID de l'utilisateur.
 * @param cvId - L'ID du CV à supprimer.
 */
export const deleteCv = (userId: string, cvId: string): Promise<void> => {
  const cvDocRef = doc(db, "users", userId, "cvs", cvId);
  return deleteDoc(cvDocRef);
};
