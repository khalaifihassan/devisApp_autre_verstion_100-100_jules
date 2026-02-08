import { create } from 'zustand';
import type { CVData, PersonalInfo, Experience, Education, Skill, Language, Project } from '../types';

interface CVState {
  cvData: CVData;
  setCVData: (data: Partial<CVData>) => void;
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  addExperience: (exp: Experience) => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  addEducation: (edu: Education) => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  addSkill: (skill: Skill) => void;
  removeSkill: (id: string) => void;
  addLanguage: (lang: Language) => void;
  removeLanguage: (id: string) => void;
  addProject: (project: Project) => void;
  removeProject: (id: string) => void;
}

const initialCVData: CVData = {
  title: 'Mon CV',
  templateId: 'modern',
  personalInfo: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    address: '',
    website: '',
    summary: '',
    photoUrl: '',
  },
  experiences: [],
  education: [],
  skills: [],
  languages: [],
  projects: [],
  updatedAt: Date.now(),
};

export const useCVStore = create<CVState>((set) => ({
  cvData: initialCVData,
  setCVData: (data) => set((state) => ({ cvData: { ...state.cvData, ...data, updatedAt: Date.now() } })),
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
  removeSkill: (id) => set((state) => ({
    cvData: {
      ...state.cvData,
      skills: state.cvData.skills.filter((s) => s.id !== id),
      updatedAt: Date.now(),
    },
  })),
  addLanguage: (lang) => set((state) => ({
    cvData: {
      ...state.cvData,
      languages: [...state.cvData.languages, lang],
      updatedAt: Date.now(),
    },
  })),
  removeLanguage: (id) => set((state) => ({
    cvData: {
      ...state.cvData,
      languages: state.cvData.languages.filter((l) => l.id !== id),
      updatedAt: Date.now(),
    },
  })),
  addProject: (project) => set((state) => ({
    cvData: {
      ...state.cvData,
      projects: [...state.cvData.projects, project],
      updatedAt: Date.now(),
    },
  })),
  removeProject: (id) => set((state) => ({
    cvData: {
      ...state.cvData,
      projects: state.cvData.projects.filter((p) => p.id !== id),
      updatedAt: Date.now(),
    },
  })),
}));
