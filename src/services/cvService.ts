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
import type { CVData } from '../types/cv';

const CV_COLLECTION = 'cvs';

export const cvService = {
  async saveCV(cv: CVData) {
    const docRef = doc(db, CV_COLLECTION, cv.id);
    await setDoc(docRef, { ...cv, updatedAt: Date.now() });
  },

  async getCV(id: string): Promise<CVData | null> {
    const docRef = doc(db, CV_COLLECTION, id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? (docSnap.data() as CVData) : null;
  },

  async getUserCVs(userId: string): Promise<CVData[]> {
    const q = query(collection(db, CV_COLLECTION), where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as CVData);
  },

  async deleteCV(id: string) {
    const docRef = doc(db, CV_COLLECTION, id);
    await deleteDoc(docRef);
  },

  async duplicateCV(cv: CVData): Promise<CVData> {
    const newCV = {
      ...cv,
      id: crypto.randomUUID(),
      title: `${cv.title} (copie)`,
      updatedAt: Date.now(),
    };
    await this.saveCV(newCV);
    return newCV;
  }
};
