import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  deleteDoc
} from 'firebase/firestore';
import { db } from './firebase';
import { CVData } from '../types/cv';

const CV_COLLECTION = 'cvs';

export const saveCV = async (userId: string, cvData: CVData) => {
  const docRef = doc(db, CV_COLLECTION, cvData.id);
  await setDoc(docRef, { ...cvData, userId, updatedAt: Date.now() });
};

export const getUserCVs = async (userId: string) => {
  const q = query(collection(db, CV_COLLECTION), where('userId', '==', userId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => doc.data() as CVData);
};

export const deleteCV = async (cvId: string) => {
  await deleteDoc(doc(db, CV_COLLECTION, cvId));
};

export const duplicateCV = async (userId: string, cvData: CVData) => {
  const newId = crypto.randomUUID();
  const newData = {
    ...cvData,
    id: newId,
    title: `${cvData.title} (Copie)`,
    updatedAt: Date.now()
  };
  await saveCV(userId, newData);
  return newData;
};
