import { create } from 'zustand';
import type { CVData, PersonalInfo, Experience, Education, Skill, CVTheme } from '../types/cv';
import { v4 as uuidv4 } from 'uuid';

interface CVState {
  cv: CVData;
  isLoading: boolean;
  setCV: (cv: CVData) => void;
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  addExperience: (exp: Omit<Experience, 'id'>) => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  reorderExperiences: (indices: { oldIndex: number; newIndex: number }) => void;
  addEducation: (edu: Omit<Education, 'id'>) => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  addSkill: (skill: Omit<Skill, 'id'>) => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  removeSkill: (id: string) => void;
  updateTheme: (theme: Partial<CVTheme>) => void;
  resetCV: () => void;
}

const initialCV: CVData = {
  id: '',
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
  experiences: [],
  educations: [],
  skills: [],
  languages: [],
  interests: [],
  theme: {
    primaryColor: '#0ea5e9',
    fontFamily: 'sans',
    templateId: 'moderne',
  },
  createdAt: Date.now(),
  updatedAt: Date.now(),
};

export const useCVStore = create<CVState>((set) => ({
  cv: initialCV,
  isLoading: false,

  setCV: (cv) => set({ cv }),

  updatePersonalInfo: (info) =>
    set((state) => ({
      cv: {
        ...state.cv,
        personalInfo: { ...state.cv.personalInfo, ...info },
        updatedAt: Date.now(),
      },
    })),

  addExperience: (exp) =>
    set((state) => ({
      cv: {
        ...state.cv,
        experiences: [...state.cv.experiences, { ...exp, id: uuidv4() }],
        updatedAt: Date.now(),
      },
    })),

  updateExperience: (id, exp) =>
    set((state) => ({
      cv: {
        ...state.cv,
        experiences: state.cv.experiences.map((e) =>
          e.id === id ? { ...e, ...exp } : e
        ),
        updatedAt: Date.now(),
      },
    })),

  removeExperience: (id) =>
    set((state) => ({
      cv: {
        ...state.cv,
        experiences: state.cv.experiences.filter((e) => e.id !== id),
        updatedAt: Date.now(),
      },
    })),

  reorderExperiences: ({ oldIndex, newIndex }) =>
    set((state) => {
      const newExperiences = [...state.cv.experiences];
      const [removed] = newExperiences.splice(oldIndex, 1);
      newExperiences.splice(newIndex, 0, removed);
      return {
        cv: { ...state.cv, experiences: newExperiences, updatedAt: Date.now() },
      };
    }),

  addEducation: (edu) =>
    set((state) => ({
      cv: {
        ...state.cv,
        educations: [...state.cv.educations, { ...edu, id: uuidv4() }],
        updatedAt: Date.now(),
      },
    })),

  updateEducation: (id, edu) =>
    set((state) => ({
      cv: {
        ...state.cv,
        educations: state.cv.educations.map((e) =>
          e.id === id ? { ...e, ...edu } : e
        ),
        updatedAt: Date.now(),
      },
    })),

  removeEducation: (id) =>
    set((state) => ({
      cv: {
        ...state.cv,
        educations: state.cv.educations.filter((e) => e.id !== id),
        updatedAt: Date.now(),
      },
    })),

  addSkill: (skill) =>
    set((state) => ({
      cv: {
        ...state.cv,
        skills: [...state.cv.skills, { ...skill, id: uuidv4() }],
        updatedAt: Date.now(),
      },
    })),

  updateSkill: (id, skill) =>
    set((state) => ({
      cv: {
        ...state.cv,
        skills: state.cv.skills.map((s) =>
          s.id === id ? { ...s, ...skill } : s
        ),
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

  updateTheme: (theme) =>
    set((state) => ({
      cv: {
        ...state.cv,
        theme: { ...state.cv.theme, ...theme },
        updatedAt: Date.now(),
      },
    })),

  resetCV: () => set({ cv: initialCV }),
}));
