import {
  collection,
  addDoc,
  updateDoc,
  doc,
  getDocs,
  query,
  deleteDoc,
  getDoc
} from "firebase/firestore";
import { db } from "./firebase";
import type { CVData } from "../types/cv";

export const saveCV = async (userId: string, cvData: CVData) => {
  if (cvData.id) {
    const cvRef = doc(db, "cvs", userId, "resumes", cvData.id);
    await updateDoc(cvRef, { ...cvData, updatedAt: new Date() });
    return cvData.id;
  } else {
    const resumesRef = collection(db, "cvs", userId, "resumes");
    const docRef = await addDoc(resumesRef, { ...cvData, createdAt: new Date(), updatedAt: new Date() });
    return docRef.id;
  }
};

export const getUserCVs = async (userId: string) => {
  const resumesRef = collection(db, "cvs", userId, "resumes");
  const q = query(resumesRef);
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as CVData));
};

export const getCVById = async (userId: string, cvId: string) => {
  const cvRef = doc(db, "cvs", userId, "resumes", cvId);
  const docSnap = await getDoc(cvRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as CVData;
  }
  return null;
};

export const deleteCV = async (userId: string, cvId: string) => {
  const cvRef = doc(db, "cvs", userId, "resumes", cvId);
  await deleteDoc(cvRef);
};
