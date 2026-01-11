import {
  collection,
  doc,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../config/firebase";

const getCvCollectionRef = (userId) => {
  return collection(db, "users", userId, "cvs");
};

export const cvService = {
  createCv: (userId, cvData) => {
    const cvsCollectionRef = getCvCollectionRef(userId);
    return addDoc(cvsCollectionRef, cvData);
  },
  getCvs: (userId) => {
    const cvsCollectionRef = getCvCollectionRef(userId);
    return getDocs(cvsCollectionRef);
  },
  updateCv: (userId, cvId, updatedData) => {
    const cvDocRef = doc(db, "users", userId, "cvs", cvId);
    return updateDoc(cvDocRef, updatedData);
  },
  deleteCv: (userId, cvId) => {
    const cvDocRef = doc(db, "users", userId, "cvs", cvId);
    return deleteDoc(cvDocRef);
  },
};
