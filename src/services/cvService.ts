import {
  collection,
  doc,
  setDoc,
  getDocs,
  getDoc,
  deleteDoc,
  query,
  orderBy
} from "firebase/firestore";
import { db } from "./firebase";
import type { CVData } from "../types";

const CV_COLLECTION = "cvs";

export const cvService = {
  async saveCV(userId: string, cvData: CVData) {
    const cvRef = doc(db, CV_COLLECTION, userId, "resumes", cvData.id);
    await setDoc(cvRef, { ...cvData, updatedAt: Date.now() });
    return cvData.id;
  },

  async getUserCVs(userId: string) {
    const cvsRef = collection(db, CV_COLLECTION, userId, "resumes");
    const q = query(cvsRef, orderBy("updatedAt", "desc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as CVData);
  },

  async getCVById(userId: string, cvId: string) {
    const cvRef = doc(db, CV_COLLECTION, userId, "resumes", cvId);
    const docSnap = await getDoc(cvRef);
    return docSnap.exists() ? (docSnap.data() as CVData) : null;
  },

  async deleteCV(userId: string, cvId: string) {
    const cvRef = doc(db, CV_COLLECTION, userId, "resumes", cvId);
    await deleteDoc(cvRef);
  },

  async duplicateCV(userId: string, cvData: CVData) {
    const newId = crypto.randomUUID();
    const duplicatedCV = {
      ...cvData,
      id: newId,
      title: `${cvData.title} (copie)`,
      updatedAt: Date.now()
    };
    await this.saveCV(userId, duplicatedCV);
    return newId;
  }
};
