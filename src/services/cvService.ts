import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
  updateDoc
} from "firebase/firestore";
import { db } from "./firebase";
import type { CVData } from "../types/cv";
import { v4 as uuidv4 } from "uuid";

const getCVCollection = (userId: string) => {
  return collection(db, "cvs", userId, "resumes");
};

export const saveCV = async (userId: string, cvData: CVData) => {
  const cvRef = doc(db, "cvs", userId, "resumes", cvData.id);
  const dataToSave = {
    ...cvData,
    lastModified: Date.now(),
    updatedAt: serverTimestamp()
  };
  await setDoc(cvRef, dataToSave, { merge: true });
  return cvData.id;
};

export const fetchUserCVs = async (userId: string): Promise<CVData[]> => {
  const cvQuery = query(getCVCollection(userId), orderBy("lastModified", "desc"));
  const querySnapshot = await getDocs(cvQuery);
  return querySnapshot.docs.map(doc => doc.data() as CVData);
};

export const getCVById = async (userId: string, cvId: string): Promise<CVData | null> => {
  const cvRef = doc(db, "cvs", userId, "resumes", cvId);
  const docSnap = await getDoc(cvRef);
  if (docSnap.exists()) {
    return docSnap.data() as CVData;
  }
  return null;
};

export const deleteCV = async (userId: string, cvId: string) => {
  const cvRef = doc(db, "cvs", userId, "resumes", cvId);
  await deleteDoc(cvRef);
};

export const duplicateCV = async (userId: string, cvData: CVData) => {
  const newId = uuidv4();
  const duplicatedData: CVData = {
    ...cvData,
    id: newId,
    title: `${cvData.title} (Copie)`,
    lastModified: Date.now()
  };
  await saveCV(userId, duplicatedData);
  return newId;
};

export const updateCVTitle = async (userId: string, cvId: string, title: string) => {
  const cvRef = doc(db, "cvs", userId, "resumes", cvId);
  await updateDoc(cvRef, {
    title,
    lastModified: Date.now()
  });
};
