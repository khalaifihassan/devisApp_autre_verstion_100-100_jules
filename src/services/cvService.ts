import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  deleteDoc,
  query,
  orderBy
} from 'firebase/firestore';
import { db } from './firebase';
import type { CVData } from '../types/cv';

const COLLECTION_NAME = 'cvs';

export const cvService = {
  async saveCV(userId: string, cvData: CVData) {
    const cvRef = doc(db, COLLECTION_NAME, userId, 'resumes', cvData.id);
    await setDoc(cvRef, {
      ...cvData,
      updatedAt: Date.now()
    });
  },

  async getUserCVs(userId: string) {
    const resumesRef = collection(db, COLLECTION_NAME, userId, 'resumes');
    const q = query(resumesRef, orderBy('updatedAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as CVData);
  },

  async getCV(userId: string, cvId: string) {
    const cvRef = doc(db, COLLECTION_NAME, userId, 'resumes', cvId);
    const docSnap = await getDoc(cvRef);
    return docSnap.exists() ? (docSnap.data() as CVData) : null;
  },

  async deleteCV(userId: string, cvId: string) {
    const cvRef = doc(db, COLLECTION_NAME, userId, 'resumes', cvId);
    await deleteDoc(cvRef);
  },

  async duplicateCV(userId: string, cvData: CVData) {
    const newId = crypto.randomUUID();
    const newCV = {
      ...cvData,
      id: newId,
      title: `${cvData.title} (copie)`,
      updatedAt: Date.now()
    };
    await this.saveCV(userId, newCV);
    return newCV;
  }
};
