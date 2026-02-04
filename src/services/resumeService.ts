import { db } from './firebase';
import { collection, doc, setDoc, getDoc, getDocs, query, where, updateDoc, deleteDoc } from 'firebase/firestore';
import type { Resume } from '../types/resume';

const RESUMES_COLLECTION = 'resumes';

export const resumeService = {
  async saveResume(resume: Resume) {
    const resumeRef = doc(db, RESUMES_COLLECTION, resume.id);
    await setDoc(resumeRef, {
      ...resume,
      updatedAt: Date.now()
    });
  },

  async getResume(id: string) {
    const resumeRef = doc(db, RESUMES_COLLECTION, id);
    const snap = await getDoc(resumeRef);
    return snap.exists() ? (snap.data() as Resume) : null;
  },

  async getUserResumes(userId: string) {
    const q = query(collection(db, RESUMES_COLLECTION), where('userId', '==', userId));
    const snap = await getDocs(q);
    return snap.docs.map(doc => doc.data() as Resume);
  },

  async updateResume(id: string, updates: Partial<Resume>) {
    const resumeRef = doc(db, RESUMES_COLLECTION, id);
    await updateDoc(resumeRef, {
      ...updates,
      updatedAt: Date.now()
    });
  },

  async deleteResume(id: string) {
    await deleteDoc(doc(db, RESUMES_COLLECTION, id));
  }
};
