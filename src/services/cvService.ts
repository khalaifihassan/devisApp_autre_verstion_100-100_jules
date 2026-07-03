import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  deleteDoc,
  updateDoc
} from "firebase/firestore";
import { db } from "./firebase";
import { CVData } from "../types/cv";
import { v4 as uuidv4 } from "uuid";

const COLLECTION_NAME = "cvs";

export const saveCV = async (userId: string, cvData: CVData) => {
  const docRef = doc(db, COLLECTION_NAME, cvData.id);
  await setDoc(docRef, { ...cvData, userId, lastModified: Date.now() });
};

export const getUserCVs = async (userId: string) => {
  const q = query(collection(db, COLLECTION_NAME), where("userId", "==", userId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => doc.data() as CVData);
};

export const getCVById = async (cvId: string) => {
  const docRef = doc(db, COLLECTION_NAME, cvId);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? docSnap.data() as CVData : null;
};

export const deleteCV = async (cvId: string) => {
  await deleteDoc(doc(db, COLLECTION_NAME, cvId));
};

export const duplicateCV = async (cv: CVData) => {
  const newCV: CVData = {
    ...cv,
    id: uuidv4(),
    title: `${cv.title} (Copie)`,
    lastModified: Date.now(),
  };
  if (cv.userId) {
    await saveCV(cv.userId, newCV);
  }
  return newCV;
};
