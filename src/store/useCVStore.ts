import { create } from 'zustand';
import type { CVData, PersonalInfo, Experience, Education, Skill } from '../types/cv';

interface CVState {
  cvData: CVData;
  setPersonalInfo: (info: PersonalInfo) => void;
  addExperience: (experience: Experience) => void;
  updateExperience: (id: string, experience: Experience) => void;
  removeExperience: (id: string) => void;
  reorderExperiences: (startIndex: number, endIndex: number) => void;
  addEducation: (education: Education) => void;
  updateEducation: (id: string, education: Education) => void;
  removeEducation: (id: string) => void;
  reorderEducations: (startIndex: number, endIndex: number) => void;
  addSkill: (skill: Skill) => void;
  updateSkill: (id: string, skill: Skill) => void;
  removeSkill: (id: string) => void;
  setTemplate: (templateId: string) => void;
  setThemeColor: (color: string) => void;
  resetCV: () => void;
  loadCV: (data: CVData) => void;
}

const initialCVData: CVData = {
  title: 'Mon CV',
  templateId: 'modern',
  personalInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    jobTitle: '',
    summary: '',
  },
  experiences: [],
  educations: [],
  skills: [],
  languages: [],
  projects: [],
  customSections: [],
  theme: {
    primaryColor: '#0ea5e9',
    secondaryColor: '#64748b',
    fontFamily: 'Inter',
    fontSize: '14px',
  },
};

export const useCVStore = create<CVState>((set) => ({
  cvData: initialCVData,

  setPersonalInfo: (info) =>
    set((state) => ({ cvData: { ...state.cvData, personalInfo: info } })),

  addExperience: (exp) =>
    set((state) => ({ cvData: { ...state.cvData, experiences: [...state.cvData.experiences, exp] } })),

  updateExperience: (id, exp) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        experiences: state.cvData.experiences.map((e) => (e.id === id ? exp : e)),
      },
    })),

  removeExperience: (id) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        experiences: state.cvData.experiences.filter((e) => e.id !== id),
      },
    })),

  reorderExperiences: (startIndex, endIndex) =>
    set((state) => {
      const experiences = [...state.cvData.experiences];
      const [removed] = experiences.splice(startIndex, 1);
      experiences.splice(endIndex, 0, removed);
      return { cvData: { ...state.cvData, experiences } };
    }),

  addEducation: (edu) =>
    set((state) => ({ cvData: { ...state.cvData, educations: [...state.cvData.educations, edu] } })),

  updateEducation: (id, edu) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        educations: state.cvData.educations.map((e) => (e.id === id ? edu : e)),
      },
    })),

  removeEducation: (id) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        educations: state.cvData.educations.filter((e) => e.id !== id),
      },
    })),

  reorderEducations: (startIndex, endIndex) =>
    set((state) => {
      const educations = [...state.cvData.educations];
      const [removed] = educations.splice(startIndex, 1);
      educations.splice(endIndex, 0, removed);
      return { cvData: { ...state.cvData, educations } };
    }),

  addSkill: (skill) =>
    set((state) => ({ cvData: { ...state.cvData, skills: [...state.cvData.skills, skill] } })),

  updateSkill: (id, skill) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        skills: state.cvData.skills.map((s) => (s.id === id ? skill : s)),
      },
    })),

  removeSkill: (id) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        skills: state.cvData.skills.filter((s) => s.id !== id),
      },
    })),

  setTemplate: (templateId) =>
    set((state) => ({ cvData: { ...state.cvData, templateId } })),

  setThemeColor: (color) =>
    set((state) => ({ cvData: { ...state.cvData, theme: { ...state.cvData.theme, primaryColor: color } } })),

  resetCV: () => set({ cvData: initialCVData }),

  loadCV: (data) => set({ cvData: data }),
}));
