import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  deleteDoc,
  query,
  addDoc
} from 'firebase/firestore';
import { db } from './firebase';
import type { CVData } from '../types';

const COLLECTION_NAME = 'cvs';

export const saveCV = async (userId: string, cvData: CVData) => {
  if (cvData.id) {
    const cvRef = doc(db, COLLECTION_NAME, userId, 'resumes', cvData.id);
    await setDoc(cvRef, { ...cvData, updatedAt: Date.now() });
    return cvData.id;
  } else {
    const resumesRef = collection(db, COLLECTION_NAME, userId, 'resumes');
    const docRef = await addDoc(resumesRef, { ...cvData, userId, updatedAt: Date.now() });
    return docRef.id;
  }
};

export const getCV = async (userId: string, cvId: string) => {
  const cvRef = doc(db, COLLECTION_NAME, userId, 'resumes', cvId);
  const docSnap = await getDoc(cvRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as CVData;
  }
  return null;
};

export const getUserCVs = async (userId: string) => {
  const resumesRef = collection(db, COLLECTION_NAME, userId, 'resumes');
  const q = query(resumesRef);
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as CVData));
};

export const deleteCV = async (userId: string, cvId: string) => {
  const cvRef = doc(db, COLLECTION_NAME, userId, 'resumes', cvId);
  await deleteDoc(cvRef);
};

export const duplicateCV = async (userId: string, cvData: CVData) => {
  const { id: _id, ...rest } = cvData;
  console.log('Duplicating CV:', _id);
  const resumesRef = collection(db, COLLECTION_NAME, userId, 'resumes');
  const docRef = await addDoc(resumesRef, {
    ...rest,
    title: `${rest.title} (copie)`,
    updatedAt: Date.now()
  });
  return docRef.id;
};
