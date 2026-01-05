// src/services/cvService.ts
import { doc, setDoc, serverTimestamp, collection, addDoc } from "firebase/firestore";
import { db } from "../config/firebase";
import { CVData } from "../types/cv.d";
import { useAuthStore } from "../store/authStore";

/**
 * Saves or updates a user's CV in Firestore.
 * If the CV has an ID, it updates the existing document.
 * If it doesn't, it creates a new one.
 * @param cvData - The CV data from the store.
 */
export const saveCv = async (cvData: CVData) => {
  const user = useAuthStore.getState().user;
  if (!user) {
    throw new Error("User must be logged in to save a CV.");
  }

  try {
    if (cvData.id) {
      // Update existing CV
      const cvRef = doc(db, `users/${user.uid}/cvs`, cvData.id);
      await setDoc(cvRef, {
        ...cvData,
        updatedAt: serverTimestamp(),
      }, { merge: true }); // merge: true prevents overwriting fields not in cvData
      console.log("CV updated successfully:", cvData.id);
      return cvData.id;
    } else {
      // Create new CV
      const cvCollectionRef = collection(db, `users/${user.uid}/cvs`);
      const newDocRef = await addDoc(cvCollectionRef, {
        ...cvData,
        userId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      console.log("New CV created successfully:", newDocRef.id);
      return newDocRef.id;
    }
  } catch (error) {
    console.error("Error saving CV:", error);
    throw error;
  }
};
