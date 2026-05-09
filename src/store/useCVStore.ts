import { create } from 'zustand';
import type { CVData } from '../types/cv';
import { v4 as uuidv4 } from 'uuid';

interface CVState {
  cv: CVData;
  setCV: (cv: CVData) => void;
  updatePersonalInfo: (info: Partial<CVData['personalInfo']>) => void;
  addExperience: () => void;
  updateExperience: (id: string, exp: Partial<import('../types/cv').Experience>) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, edu: Partial<import('../types/cv').Education>) => void;
  removeEducation: (id: string) => void;
  addSkill: () => void;
  updateSkill: (id: string, skill: Partial<import('../types/cv').Skill>) => void;
  removeSkill: (id: string) => void;
  setTheme: (theme: Partial<CVData['theme']>) => void;
}

const initialCV: CVData = {
  id: uuidv4(),
  userId: '',
  title: 'Mon CV',
  personalInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    jobTitle: '',
    summary: '',
  },
  experience: [],
  education: [],
  skills: [],
  language: 'fr',
  theme: {
    primaryColor: '#2563eb',
    fontFamily: 'Inter',
    templateId: 'moderne',
  },
  updatedAt: Date.now(),
};

export const useCVStore = create<CVState>((set) => ({
  cv: initialCV,
  setCV: (cv) => set({ cv }),
  updatePersonalInfo: (info) =>
    set((state) => ({
      cv: {
        ...state.cv,
        personalInfo: { ...state.cv.personalInfo, ...info },
        updatedAt: Date.now(),
      },
    })),
  addExperience: () =>
    set((state) => ({
      cv: {
        ...state.cv,
        experience: [
          ...state.cv.experience,
          {
            id: uuidv4(),
            company: '',
            position: '',
            location: '',
            startDate: '',
            endDate: '',
            current: false,
            description: '',
          },
        ],
        updatedAt: Date.now(),
      },
    })),
  updateExperience: (id, exp) =>
    set((state) => ({
      cv: {
        ...state.cv,
        experience: state.cv.experience.map((e) => (e.id === id ? { ...e, ...exp } : e)),
        updatedAt: Date.now(),
      },
    })),
  removeExperience: (id) =>
    set((state) => ({
      cv: {
        ...state.cv,
        experience: state.cv.experience.filter((e) => e.id !== id),
        updatedAt: Date.now(),
      },
    })),
  addEducation: () =>
    set((state) => ({
      cv: {
        ...state.cv,
        education: [
          ...state.cv.education,
          {
            id: uuidv4(),
            school: '',
            degree: '',
            field: '',
            location: '',
            startDate: '',
            endDate: '',
            description: '',
          },
        ],
        updatedAt: Date.now(),
      },
    })),
  updateEducation: (id, edu) =>
    set((state) => ({
      cv: {
        ...state.cv,
        education: state.cv.education.map((e) => (e.id === id ? { ...e, ...edu } : e)),
        updatedAt: Date.now(),
      },
    })),
  removeEducation: (id) =>
    set((state) => ({
      cv: {
        ...state.cv,
        education: state.cv.education.filter((e) => e.id !== id),
        updatedAt: Date.now(),
      },
    })),
  addSkill: () =>
    set((state) => ({
      cv: {
        ...state.cv,
        skills: [...state.cv.skills, { id: uuidv4(), name: '', level: 3 }],
        updatedAt: Date.now(),
      },
    })),
  updateSkill: (id, skill) =>
    set((state) => ({
      cv: {
        ...state.cv,
        skills: state.cv.skills.map((s) => (s.id === id ? { ...s, ...skill } : s)),
        updatedAt: Date.now(),
      },
    })),
  removeSkill: (id) =>
    set((state) => ({
      cv: {
        ...state.cv,
        skills: state.cv.skills.filter((s) => s.id !== id),
        updatedAt: Date.now(),
      },
    })),
  setTheme: (theme) =>
    set((state) => ({
      cv: {
        ...state.cv,
        theme: { ...state.cv.theme, ...theme },
        updatedAt: Date.now(),
      },
    })),
}));
