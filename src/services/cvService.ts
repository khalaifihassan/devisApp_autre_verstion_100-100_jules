import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  deleteDoc,


} from 'firebase/firestore';
import { db } from './firebase';
import type { CVData } from '../types/cv';
import { v4 as uuidv4 } from 'uuid';

const CV_COLLECTION = 'cvs';

export const cvService = {
  async saveCV(cv: CVData): Promise<string> {
    const cvId = cv.id || uuidv4();
    const cvRef = doc(db, CV_COLLECTION, cvId);

    const dataToSave = {
      ...cv,
      id: cvId,
      updatedAt: Date.now()
    };

    await setDoc(cvRef, dataToSave, { merge: true });
    return cvId;
  },

  async getCVs(userId: string): Promise<CVData[]> {
    if (!userId) return [];
    const q = query(collection(db, CV_COLLECTION), where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as CVData);
  },

  async getCVById(id: string): Promise<CVData | null> {
    const docRef = doc(db, CV_COLLECTION, id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? (docSnap.data() as CVData) : null;
  },

  async deleteCV(id: string): Promise<void> {
    await deleteDoc(doc(db, CV_COLLECTION, id));
  },

  async duplicateCV(cv: CVData): Promise<string> {
    const newId = uuidv4();
    const duplicatedCV = {
      ...cv,
      id: newId,
      title: `${cv.title} (Copie)`,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    await setDoc(doc(db, CV_COLLECTION, newId), duplicatedCV);
    return newId;
  }
};
