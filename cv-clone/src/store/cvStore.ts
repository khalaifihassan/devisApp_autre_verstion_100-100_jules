import { create } from 'zustand';

interface CvState {
  // Définissez ici les propriétés de votre état de CV
  // Exemple :
  // title: string;
  // setTitle: (title: string) => void;
}

export const useCvStore = create<CvState>((set) => ({
  // Initialisez ici votre état
  // Exemple :
  // title: 'Nouveau CV',
  // setTitle: (title) => set({ title }),
}));
