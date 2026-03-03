import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  getDoc
} from 'firebase/firestore';
import { db } from './firebase';
import type { CVData } from '../types/cv';

const CV_COLLECTION = 'cvs';

export const saveCV = async (userId: string, cvData: CVData) => {
  if (cvData.id) {
    const cvRef = doc(db, CV_COLLECTION, userId, 'resumes', cvData.id);
    await updateDoc(cvRef, { ...cvData, updatedAt: Date.now() });
    return cvData.id;
  } else {
    const resumesRef = collection(db, CV_COLLECTION, userId, 'resumes');
    const docRef = await addDoc(resumesRef, { ...cvData, userId, updatedAt: Date.now() });
    return docRef.id;
  }
};

export const fetchUserCVs = async (userId: string) => {
  const resumesRef = collection(db, CV_COLLECTION, userId, 'resumes');
  const querySnapshot = await getDocs(resumesRef);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as CVData));
};

export const deleteCV = async (userId: string, cvId: string) => {
  const cvRef = doc(db, CV_COLLECTION, userId, 'resumes', cvId);
  await deleteDoc(cvRef);
};

export const getCV = async (userId: string, cvId: string) => {
  const cvRef = doc(db, CV_COLLECTION, userId, 'resumes', cvId);
  const docSnap = await getDoc(cvRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as CVData;
  }
  return null;
};

export const duplicateCV = async (userId: string, cvData: CVData) => {
  const rest = { ...cvData };
  delete rest.id;
  return await saveCV(userId, { ...rest, title: `${rest.title} (Copie)`, updatedAt: Date.now() });
};
