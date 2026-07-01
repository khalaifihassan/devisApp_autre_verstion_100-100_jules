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
} from 'firebase/firestore';
import { db } from './firebase';
import { CVData } from '../types/cv';
import { v4 as uuidv4 } from 'uuid';

export const cvService = {
  async saveCV(cv: CVData) {
    const cvRef = doc(db, 'cvs', cv.id);
    await setDoc(cvRef, { ...cv, updatedAt: Date.now() });
    return cv.id;
  },

  async getUserCVs(userId: string) {
    const q = query(collection(db, 'cvs'), where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as CVData);
  },

  async getCVById(id: string) {
    const docRef = doc(db, 'cvs', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? docSnap.data() as CVData : null;
  },

  async deleteCV(id: string) {
    await deleteDoc(doc(db, 'cvs', id));
  },

  async duplicateCV(cv: CVData) {
    const newCV = {
      ...cv,
      id: uuidv4(),
      title: `${cv.title} (copie)`,
      updatedAt: Date.now(),
    };
    await this.saveCV(newCV);
    return newCV;
  }
};
