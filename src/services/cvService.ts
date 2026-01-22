// src/services/cvService.ts

import { doc, getDoc, setDoc, DocumentData } from 'firebase/firestore';
import { db } from '../config/firebase';
import { CVData } from '../types/cv'; // Assurez-vous que ce type est défini

// Sauvegarder un CV
export const saveCV = async (userId: string, cvData: CVData): Promise<void> => {
  // Crée une référence au document du CV
  const cvRef = doc(db, 'cvs', userId, 'resumes', cvData.id);
  await setDoc(cvRef, cvData, { merge: true }); // merge: true pour ne pas écraser les champs non modifiés
};

// Récupérer un CV spécifique
export const getCV = async (userId: string, cvId: string): Promise<DocumentData | null> => {
  const cvRef = doc(db, 'cvs', userId, 'resumes', cvId);
  const cvSnap = await getDoc(cvRef);

  if (cvSnap.exists()) {
    return cvSnap.data();
  } else {
    console.error('No such document!');
    return null;
  }
};
