import { create } from 'zustand';
import { CVData, PersonalInfo, Experience, Education, Skill, CVTheme } from '../types/cv';
import { v4 as uuidv4 } from 'uuid';

interface CVState {
  cvData: CVData;
  setCVData: (data: Partial<CVData>) => void;
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  addExperience: (exp: Experience) => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  reorderExperiences: (startIndex: number, endIndex: number) => void;
  addEducation: (edu: Education) => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  addSkill: (skill: Skill) => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  removeSkill: (id: string) => void;
  updateTheme: (theme: Partial<CVTheme>) => void;
}

const initialCVData: CVData = {
  id: uuidv4(),
  title: 'Mon CV',
  templateId: 'modern',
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
  education: [],
  skills: [],
  languages: [],
  hobbies: [],
  theme: {
    primaryColor: '#3b82f6',
    fontFamily: 'sans',
    fontSize: 'medium',
  },
  updatedAt: Date.now(),
};

export const useCVStore = create<CVState>((set) => ({
  cvData: initialCVData,
  setCVData: (data) => set((state) => ({
    cvData: { ...state.cvData, ...data, updatedAt: Date.now() }
  })),
  updatePersonalInfo: (info) => set((state) => ({
    cvData: {
      ...state.cvData,
      personalInfo: { ...state.cvData.personalInfo, ...info },
      updatedAt: Date.now(),
    },
  })),
  addExperience: (exp) => set((state) => ({
    cvData: {
      ...state.cvData,
      experiences: [...state.cvData.experiences, exp],
      updatedAt: Date.now(),
    },
  })),
  updateExperience: (id, exp) => set((state) => ({
    cvData: {
      ...state.cvData,
      experiences: state.cvData.experiences.map((e) => (e.id === id ? { ...e, ...exp } : e)),
      updatedAt: Date.now(),
    },
  })),
  removeExperience: (id) => set((state) => ({
    cvData: {
      ...state.cvData,
      experiences: state.cvData.experiences.filter((e) => e.id !== id),
      updatedAt: Date.now(),
    },
  })),
  reorderExperiences: (startIndex, endIndex) => set((state) => {
    const result = Array.from(state.cvData.experiences);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return {
      cvData: { ...state.cvData, experiences: result, updatedAt: Date.now() }
    };
  }),
  addEducation: (edu) => set((state) => ({
    cvData: {
      ...state.cvData,
      education: [...state.cvData.education, edu],
      updatedAt: Date.now(),
    },
  })),
  updateEducation: (id, edu) => set((state) => ({
    cvData: {
      ...state.cvData,
      education: state.cvData.education.map((e) => (e.id === id ? { ...e, ...edu } : e)),
      updatedAt: Date.now(),
    },
  })),
  removeEducation: (id) => set((state) => ({
    cvData: {
      ...state.cvData,
      education: state.cvData.education.filter((e) => e.id !== id),
      updatedAt: Date.now(),
    },
  })),
  addSkill: (skill) => set((state) => ({
    cvData: {
      ...state.cvData,
      skills: [...state.cvData.skills, skill],
      updatedAt: Date.now(),
    },
  })),
  updateSkill: (id, skill) => set((state) => ({
    cvData: {
      ...state.cvData,
      skills: state.cvData.skills.map((s) => (s.id === id ? { ...s, ...skill } : s)),
      updatedAt: Date.now(),
    },
  })),
  removeSkill: (id) => set((state) => ({
    cvData: {
      ...state.cvData,
      skills: state.cvData.skills.filter((s) => s.id !== id),
      updatedAt: Date.now(),
    },
  })),
  updateTheme: (theme) => set((state) => ({
    cvData: {
      ...state.cvData,
      theme: { ...state.cvData.theme, ...theme },
      updatedAt: Date.now(),
    },
  })),
}));
