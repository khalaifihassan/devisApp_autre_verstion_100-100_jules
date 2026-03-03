import { create } from 'zustand';
import type { CVData, Experience, Education, Skill } from '../types/cv';

interface CVState {
  cvData: CVData;
  setCVData: (data: Partial<CVData>) => void;
  updatePersonalInfo: (info: Partial<CVData['personalInfo']>) => void;
  addExperience: (exp: Experience) => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  addEducation: (edu: Education) => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  addSkill: (skill: Skill) => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  removeSkill: (id: string) => void;
  setTemplate: (templateId: string) => void;
  resetCV: () => void;
}

const initialState: CVData = {
  templateId: 'modern',
  title: 'Mon CV',
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    jobTitle: '',
    summary: '',
  },
  experience: [],
  education: [],
  skills: [],
  languages: [],
  interests: [],
  updatedAt: Date.now(),
};

export const useCVStore = create<CVState>((set) => ({
  cvData: initialState,
  setCVData: (data) => set((state) => ({ cvData: { ...state.cvData, ...data } })),
  updatePersonalInfo: (info) => set((state) => ({
    cvData: {
      ...state.cvData,
      personalInfo: { ...state.cvData.personalInfo, ...info }
    }
  })),
  addExperience: (exp) => set((state) => ({
    cvData: { ...state.cvData, experience: [...state.cvData.experience, exp] }
  })),
  updateExperience: (id, exp) => set((state) => ({
    cvData: {
      ...state.cvData,
      experience: state.cvData.experience.map(e => e.id === id ? { ...e, ...exp } : e)
    }
  })),
  removeExperience: (id) => set((state) => ({
    cvData: {
      ...state.cvData,
      experience: state.cvData.experience.filter(e => e.id !== id)
    }
  })),
  addEducation: (edu) => set((state) => ({
    cvData: { ...state.cvData, education: [...state.cvData.education, edu] }
  })),
  updateEducation: (id, edu) => set((state) => ({
    cvData: {
      ...state.cvData,
      education: state.cvData.education.map(e => e.id === id ? { ...e, ...edu } : e)
    }
  })),
  removeEducation: (id) => set((state) => ({
    cvData: {
      ...state.cvData,
      education: state.cvData.education.filter(e => e.id !== id)
    }
  })),
  addSkill: (skill) => set((state) => ({
    cvData: { ...state.cvData, skills: [...state.cvData.skills, skill] }
  })),
  updateSkill: (id, skill) => set((state) => ({
    cvData: {
      ...state.cvData,
      skills: state.cvData.skills.map(s => s.id === id ? { ...s, ...skill } : s)
    }
  })),
  removeSkill: (id) => set((state) => ({
    cvData: {
      ...state.cvData,
      skills: state.cvData.skills.filter(s => s.id !== id)
    }
  })),
  setTemplate: (templateId) => set((state) => ({
    cvData: { ...state.cvData, templateId }
  })),
  resetCV: () => set({ cvData: initialState }),
}));
