import { create } from 'zustand';
import type { CVData, PersonalInfo, Experience, Education, Skill, Language, CVTheme } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface CVState {
  cvData: CVData;
  setCVData: (data: Partial<CVData>) => void;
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
  reorderExperiences: (items: Experience[]) => void;
  reorderEducation: (items: Education[]) => void;
  reorderSkills: (items: Skill[]) => void;
  updateTheme: (theme: Partial<CVTheme>) => void;
  resetCV: () => void;
}

const initialCVData: CVData = {
  id: uuidv4(),
  userId: '',
  title: 'Mon CV',
  templateId: 'modern',
  personalInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    summary: '',
    jobTitle: '',
  },
  experiences: [],
  education: [],
  skills: [],
  languages: [],
  hobbies: [],
  theme: {
    primaryColor: '#3b82f6',
    fontFamily: 'sans'
  },
  updatedAt: Date.now(),
};

export const useCVStore = create<CVState>((set) => ({
  cvData: initialCVData,
  setCVData: (data) => set((state) => ({ cvData: { ...state.cvData, ...data } })),

  updatePersonalInfo: (info) => set((state) => ({
    cvData: {
      ...state.cvData,
      personalInfo: { ...state.cvData.personalInfo, ...info }
    }
  })),

  addExperience: () => set((state) => ({
    cvData: {
      ...state.cvData,
      experiences: [...state.cvData.experiences, {
        id: uuidv4(),
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        current: false,
        description: '',
        city: ''
      }]
    }
  })),

  updateExperience: (id, exp) => set((state) => ({
    cvData: {
      ...state.cvData,
      experiences: state.cvData.experiences.map((e) => e.id === id ? { ...e, ...exp } : e)
    }
  })),

  removeExperience: (id) => set((state) => ({
    cvData: {
      ...state.cvData,
      experiences: state.cvData.experiences.filter((e) => e.id !== id)
    }
  })),

  addEducation: () => set((state) => ({
    cvData: {
      ...state.cvData,
      education: [...state.cvData.education, {
        id: uuidv4(),
        school: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
        description: '',
        city: ''
      }]
    }
  })),

  updateEducation: (id, edu) => set((state) => ({
    cvData: {
      ...state.cvData,
      education: state.cvData.education.map((e) => e.id === id ? { ...e, ...edu } : e)
    }
  })),

  removeEducation: (id) => set((state) => ({
    cvData: {
      ...state.cvData,
      education: state.cvData.education.filter((e) => e.id !== id)
    }
  })),

  addSkill: () => set((state) => ({
    cvData: {
      ...state.cvData,
      skills: [...state.cvData.skills, { id: uuidv4(), name: '', level: 3 }]
    }
  })),

  updateSkill: (id, skill) => set((state) => ({
    cvData: {
      ...state.cvData,
      skills: state.cvData.skills.map((s) => s.id === id ? { ...s, ...skill } : s)
    }
  })),

  removeSkill: (id) => set((state) => ({
    cvData: {
      ...state.cvData,
      skills: state.cvData.skills.filter((s) => s.id !== id)
    }
  })),

  addLanguage: () => set((state) => ({
    cvData: {
      ...state.cvData,
      languages: [...state.cvData.languages, { id: uuidv4(), name: '', level: 'Français' }]
    }
  })),

  updateLanguage: (id, lang) => set((state) => ({
    cvData: {
      ...state.cvData,
      languages: state.cvData.languages.map((l) => l.id === id ? { ...l, ...lang } : l)
    }
  })),

  removeLanguage: (id) => set((state) => ({
    cvData: {
      ...state.cvData,
      languages: state.cvData.languages.filter((l) => l.id !== id)
    }
  })),

  reorderExperiences: (items) => set((state) => ({
    cvData: { ...state.cvData, experiences: items }
  })),

  reorderEducation: (items) => set((state) => ({
    cvData: { ...state.cvData, education: items }
  })),

  reorderSkills: (items) => set((state) => ({
    cvData: { ...state.cvData, skills: items }
  })),

  updateTheme: (theme) => set((state) => ({
    cvData: {
      ...state.cvData,
      theme: { ...state.cvData.theme, ...theme }
    }
  })),

  resetCV: () => set({ cvData: { ...initialCVData, id: uuidv4() } }),
}));
