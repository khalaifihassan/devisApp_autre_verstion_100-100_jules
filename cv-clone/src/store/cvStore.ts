// src/store/cvStore.ts
import { create } from 'zustand';
import { CVData, Profile, Experience, Education, Skill, Language } from '../types/cv.d';

export type TemplateID = 'modern' | 'professional' | 'minimalist' | 'creative' | 'student' | 'tech' | 'classic';

// A function to create a default empty state for a new CV
const createInitialCv = (): CVData => ({
  id: '',
  userId: '',
  title: 'Untitled CV',
  template: 'modern', // Add template property
  profile: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    website: '',
  },
  summary: '',
  experiences: [],
  educations: [],
  skills: [],
  languages: [],
  createdAt: null,
  updatedAt: null,
});

interface CvState {
  cv: CVData;
  isSaving: boolean;
  lastSaved: Date | null;
  // Action to load an existing CV into the store
  loadCv: (cv: CVData) => void;
  // Action to update a specific field in the profile section
  updateProfile: (field: keyof Profile, value: string) => void;
  // More actions will be added here for experiences, educations, etc.
  updateSummary: (summary: string) => void;
  setTemplate: (template: TemplateID) => void;
  setCvId: (id: string) => void;
  setSavingState: (isSaving: boolean, lastSaved?: Date) => void;
}

export const useCvStore = create<CvState>((set) => ({
  cv: createInitialCv(),
  isSaving: false,
  lastSaved: null,
  loadCv: (cv) => set({ cv }),
  updateProfile: (field, value) =>
    set((state) => ({
      cv: {
        ...state.cv,
        profile: {
          ...state.cv.profile,
          [field]: value,
        },
      },
    })),
  updateSummary: (summary) =>
    set((state) => ({
      cv: {
        ...state.cv,
        summary: summary,
      },
    })),
  setTemplate: (template) =>
    set((state) => ({
      cv: {
        ...state.cv,
        template: template,
      },
    })),
  setCvId: (id) =>
    set((state) => ({
      cv: {
        ...state.cv,
        id: id,
      },
    })),
  setSavingState: (isSaving, lastSaved) => set((state) => ({
    isSaving,
    lastSaved: lastSaved ?? state.lastSaved, // Only update lastSaved if a new date is provided
  })),
}));
