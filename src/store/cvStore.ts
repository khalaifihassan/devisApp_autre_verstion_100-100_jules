import { create } from 'zustand';
import type { Cv } from '../types';

interface CvState {
  activeCv: Cv | null;
  loadCv: (cv: Cv) => void;
  updateCv: (updatedContent: Partial<Cv>) => void;
  resetCv: () => void;
}

export const useCvStore = create<CvState>((set) => ({
  activeCv: null,
  loadCv: (cv) => set({ activeCv: cv }),
  updateCv: (updatedContent) =>
    set((state) => ({
      activeCv: state.activeCv
        ? { ...state.activeCv, ...updatedContent }
        : null,
    })),
  resetCv: () => set({ activeCv: null }),
}));
