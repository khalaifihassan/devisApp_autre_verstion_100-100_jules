import { create } from 'zustand';
import type { CVData, PersonalInfo, Experience, Education, Skill, Language } from '../types/cv';
import { v4 as uuidv4 } from 'uuid';

interface CVState {
  cv: CVData;
  setCV: (cv: CVData) => void;
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  addExperience: () => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  addSkill: () => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  removeSkill: (id: string) => void;
  addLanguage: () => void;
  updateLanguage: (id: string, lang: Partial<Language>) => void;
  removeLanguage: (id: string) => void;
  updateTheme: (theme: Partial<CVData['theme']>) => void;
  reorderExperiences: (indices: { oldIndex: number; newIndex: number }) => void;
}

const initialCV: CVData = {
  id: uuidv4(),
  title: 'Mon CV',
  template: 'moderne',
  theme: {
    primaryColor: '#2563eb',
    fontFamily: 'Inter',
  },
  personalInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    jobTitle: '',
    summary: '',
  },
  experiences: [],
  educations: [],
  skills: [],
  languages: [],
};

export const useCVStore = create<CVState>((set) => ({
  cv: initialCV,
  setCV: (cv) => set({ cv }),
  updatePersonalInfo: (info) =>
    set((state) => ({
      cv: { ...state.cv, personalInfo: { ...state.cv.personalInfo, ...info } },
    })),
  addExperience: () =>
    set((state) => ({
      cv: {
        ...state.cv,
        experiences: [
          ...state.cv.experiences,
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
      },
    })),
  updateExperience: (id, exp) =>
    set((state) => ({
      cv: {
        ...state.cv,
        experiences: state.cv.experiences.map((e) =>
          e.id === id ? { ...e, ...exp } : e
        ),
      },
    })),
  removeExperience: (id) =>
    set((state) => ({
      cv: {
        ...state.cv,
        experiences: state.cv.experiences.filter((e) => e.id !== id),
      },
    })),
  addEducation: () =>
    set((state) => ({
      cv: {
        ...state.cv,
        educations: [
          ...state.cv.educations,
          {
            id: uuidv4(),
            school: '',
            degree: '',
            field: '',
            location: '',
            startDate: '',
            endDate: '',
            current: false,
            description: '',
          },
        ],
      },
    })),
  updateEducation: (id, edu) =>
    set((state) => ({
      cv: {
        ...state.cv,
        educations: state.cv.educations.map((e) =>
          e.id === id ? { ...e, ...edu } : e
        ),
      },
    })),
  removeEducation: (id) =>
    set((state) => ({
      cv: {
        ...state.cv,
        educations: state.cv.educations.filter((e) => e.id !== id),
      },
    })),
  addSkill: () =>
    set((state) => ({
      cv: {
        ...state.cv,
        skills: [
          ...state.cv.skills,
          { id: uuidv4(), name: '', level: 3 },
        ],
      },
    })),
  updateSkill: (id, skill) =>
    set((state) => ({
      cv: {
        ...state.cv,
        skills: state.cv.skills.map((s) =>
          s.id === id ? { ...s, ...skill } : s
        ),
      },
    })),
  removeSkill: (id) =>
    set((state) => ({
      cv: {
        ...state.cv,
        skills: state.cv.skills.filter((s) => s.id !== id),
      },
    })),
  addLanguage: () =>
    set((state) => ({
      cv: {
        ...state.cv,
        languages: [
          ...state.cv.languages,
          { id: uuidv4(), name: '', level: '' },
        ],
      },
    })),
  updateLanguage: (id, lang) =>
    set((state) => ({
      cv: {
        ...state.cv,
        languages: state.cv.languages.map((l) =>
          l.id === id ? { ...l, ...lang } : l
        ),
      },
    })),
  removeLanguage: (id) =>
    set((state) => ({
      cv: {
        ...state.cv,
        languages: state.cv.languages.filter((l) => l.id !== id),
      },
    })),
  updateTheme: (theme) =>
    set((state) => ({
      cv: { ...state.cv, theme: { ...state.cv.theme, ...theme } },
    })),
  reorderExperiences: ({ oldIndex, newIndex }) =>
    set((state) => {
      const newExperiences = [...state.cv.experiences];
      const [removed] = newExperiences.splice(oldIndex, 1);
      newExperiences.splice(newIndex, 0, removed);
      return { cv: { ...state.cv, experiences: newExperiences } };
    }),
}));
