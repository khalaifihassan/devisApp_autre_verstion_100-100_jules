import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  getDocs,
  getDoc
} from 'firebase/firestore';
import { db } from './firebase';
import type { CVData } from '../types/cv';

const COLLECTION_NAME = 'cvs';

export const cvService = {
  async saveCV(cv: CVData, userId: string) {
    if (cv.id && !cv.id.includes('-')) { // Simplistic check if it's already in firestore
       // Actually we use UUIDs from frontend, so we might want to check if doc exists
    }

    const cvToSave = {
      ...cv,
      userId,
      updatedAt: Date.now(),
    };

    if (cv.userId) {
       const docRef = doc(db, COLLECTION_NAME, cv.id);
       const docSnap = await getDoc(docRef);
       if (docSnap.exists()) {
         await updateDoc(docRef, cvToSave as any);
         return cv.id;
       }
    }

    const docRef = await addDoc(collection(db, COLLECTION_NAME), cvToSave);
    return docRef.id;
  },

  async updateCV(id: string, data: Partial<CVData>) {
    const docRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(docRef, { ...data, updatedAt: Date.now() } as any);
  },

  async getUserCVs(userId: string) {
    const q = query(collection(db, COLLECTION_NAME), where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as CVData));
  },

  async getCV(id: string) {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { ...docSnap.data(), id: docSnap.id } as CVData;
    }
    return null;
  },

  async deleteCV(id: string) {
    await deleteDoc(doc(db, COLLECTION_NAME, id));
  },

  async duplicateCV(cv: CVData, userId: string) {
    const { id: _id, ...rest } = cv;
    return this.saveCV({ ...rest, title: `${cv.title} (Copie)`, id: '' } as any, userId);
  }
};
