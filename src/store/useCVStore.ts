import { create } from 'zustand';
import type { CVData, PersonalInfo, Experience, Education, Skill, Language } from '../types/cv';
import { v4 as uuidv4 } from 'uuid';

interface CVStore {
  cvData: CVData;
  isLoading: boolean;
  error: string | null;

  // Actions
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  addExperience: () => void;
  updateExperience: (id: string, experience: Partial<Experience>) => void;
  deleteExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, education: Partial<Education>) => void;
  deleteEducation: (id: string) => void;
  addSkill: () => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  deleteSkill: (id: string) => void;
  addLanguage: () => void;
  updateLanguage: (id: string, language: Partial<Language>) => void;
  deleteLanguage: (id: string) => void;
  setTemplate: (templateId: string) => void;
  setCVData: (data: CVData) => void;
  resetCV: () => void;
}

const initialCVData: CVData = {
  id: uuidv4(),
  title: "Mon CV",
  templateId: "moderne",
  lastModified: Date.now(),
  personalInfo: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    jobTitle: "",
    summary: ""
  },
  experiences: [],
  educations: [],
  skills: [],
  languages: [],
  settings: {
    primaryColor: "#0ea5e9",
    fontFamily: "Inter",
    fontSize: "14px"
  }
};

export const useCVStore = create<CVStore>((set) => ({
  cvData: initialCVData,
  isLoading: false,
  error: null,

  updatePersonalInfo: (info) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        personalInfo: { ...state.cvData.personalInfo, ...info },
        lastModified: Date.now()
      }
    })),

  addExperience: () =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        experiences: [
          ...state.cvData.experiences,
          {
            id: uuidv4(),
            company: "",
            position: "",
            location: "",
            startDate: "",
            endDate: "",
            current: false,
            description: ""
          }
        ],
        lastModified: Date.now()
      }
    })),

  updateExperience: (id, experience) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        experiences: state.cvData.experiences.map((exp) =>
          exp.id === id ? { ...exp, ...experience } : exp
        ),
        lastModified: Date.now()
      }
    })),

  deleteExperience: (id) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        experiences: state.cvData.experiences.filter((exp) => exp.id !== id),
        lastModified: Date.now()
      }
    })),

  addEducation: () =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        educations: [
          ...state.cvData.educations,
          {
            id: uuidv4(),
            school: "",
            degree: "",
            field: "",
            location: "",
            startDate: "",
            endDate: "",
            description: ""
          }
        ],
        lastModified: Date.now()
      }
    })),

  updateEducation: (id, education) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        educations: state.cvData.educations.map((edu) =>
          edu.id === id ? { ...edu, ...education } : edu
        ),
        lastModified: Date.now()
      }
    })),

  deleteEducation: (id) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        educations: state.cvData.educations.filter((edu) => edu.id !== id),
        lastModified: Date.now()
      }
    })),

  addSkill: () =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        skills: [
          ...state.cvData.skills,
          {
            id: uuidv4(),
            name: "",
            level: 3
          }
        ],
        lastModified: Date.now()
      }
    })),

  updateSkill: (id, skill) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        skills: state.cvData.skills.map((s) =>
          s.id === id ? { ...s, ...skill } : s
        ),
        lastModified: Date.now()
      }
    })),

  deleteSkill: (id) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        skills: state.cvData.skills.filter((s) => s.id !== id),
        lastModified: Date.now()
      }
    })),

  addLanguage: () =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        languages: [
          ...state.cvData.languages,
          {
            id: uuidv4(),
            name: "",
            level: ""
          }
        ],
        lastModified: Date.now()
      }
    })),

  updateLanguage: (id, language) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        languages: state.cvData.languages.map((l) =>
          l.id === id ? { ...l, ...language } : l
        ),
        lastModified: Date.now()
      }
    })),

  deleteLanguage: (id) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        languages: state.cvData.languages.filter((l) => l.id !== id),
        lastModified: Date.now()
      }
    })),

  setTemplate: (templateId) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        templateId,
        lastModified: Date.now()
      }
    })),

  setCVData: (data) =>
    set(() => ({
      cvData: data
    })),

  resetCV: () =>
    set(() => ({
      cvData: initialCVData
    }))
}));
