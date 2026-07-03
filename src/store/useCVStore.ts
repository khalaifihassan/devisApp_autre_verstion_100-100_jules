import { create } from 'zustand';
import { CVData, PersonalInfo, Experience, Education, Skill, CVTheme } from '../types/cv';
import { v4 as uuidv4 } from 'uuid';

interface CVState {
  cv: CVData;
  setCV: (cv: CVData) => void;
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  addExperience: () => void;
  updateExperience: (id: string, experience: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  reorderExperiences: (experiences: Experience[]) => void;
  addEducation: () => void;
  updateEducation: (id: string, education: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  reorderEducation: (education: Education[]) => void;
  addSkill: () => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  removeSkill: (id: string) => void;
  updateTheme: (theme: Partial<CVTheme>) => void;
  setLanguage: (lang: 'fr' | 'en') => void;
}

const initialCV: CVData = {
  id: uuidv4(),
  title: 'Mon CV',
  lastModified: Date.now(),
  personalInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    title: '',
    summary: '',
  },
  experiences: [],
  education: [],
  skills: [],
  theme: {
    primaryColor: '#3b82f6',
    fontFamily: 'Inter',
    templateId: 'moderne',
  },
  language: 'fr',
};

export const useCVStore = create<CVState>((set) => ({
  cv: initialCV,
  setCV: (cv) => set({ cv }),
  updatePersonalInfo: (info) =>
    set((state) => ({
      cv: {
        ...state.cv,
        personalInfo: { ...state.cv.personalInfo, ...info },
        lastModified: Date.now(),
      },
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
            startDate: '',
            endDate: '',
            current: false,
            description: '',
            location: '',
          },
        ],
        lastModified: Date.now(),
      },
    })),
  updateExperience: (id, updatedExperience) =>
    set((state) => ({
      cv: {
        ...state.cv,
        experiences: state.cv.experiences.map((exp) =>
          exp.id === id ? { ...exp, ...updatedExperience } : exp
        ),
        lastModified: Date.now(),
      },
    })),
  removeExperience: (id) =>
    set((state) => ({
      cv: {
        ...state.cv,
        experiences: state.cv.experiences.filter((exp) => exp.id !== id),
        lastModified: Date.now(),
      },
    })),
  reorderExperiences: (experiences) =>
    set((state) => ({
      cv: {
        ...state.cv,
        experiences,
        lastModified: Date.now(),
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
            startDate: '',
            endDate: '',
            current: false,
            description: '',
            location: '',
          },
        ],
        lastModified: Date.now(),
      },
    })),
  updateEducation: (id, updatedEducation) =>
    set((state) => ({
      cv: {
        ...state.cv,
        education: state.cv.education.map((edu) =>
          edu.id === id ? { ...edu, ...updatedEducation } : edu
        ),
        lastModified: Date.now(),
      },
    })),
  removeEducation: (id) =>
    set((state) => ({
      cv: {
        ...state.cv,
        education: state.cv.education.filter((edu) => edu.id !== id),
        lastModified: Date.now(),
      },
    })),
  reorderEducation: (education) =>
    set((state) => ({
      cv: {
        ...state.cv,
        education,
        lastModified: Date.now(),
      },
    })),
  addSkill: () =>
    set((state) => ({
      cv: {
        ...state.cv,
        skills: [
          ...state.cv.skills,
          {
            id: uuidv4(),
            name: '',
            level: 3,
          },
        ],
        lastModified: Date.now(),
      },
    })),
  updateSkill: (id, updatedSkill) =>
    set((state) => ({
      cv: {
        ...state.cv,
        skills: state.cv.skills.map((skill) =>
          skill.id === id ? { ...skill, ...updatedSkill } : skill
        ),
        lastModified: Date.now(),
      },
    })),
  removeSkill: (id) =>
    set((state) => ({
      cv: {
        ...state.cv,
        skills: state.cv.skills.filter((skill) => skill.id !== id),
        lastModified: Date.now(),
      },
    })),
  updateTheme: (theme) =>
    set((state) => ({
      cv: {
        ...state.cv,
        theme: { ...state.cv.theme, ...theme },
        lastModified: Date.now(),
      },
    })),
  setLanguage: (language) =>
    set((state) => ({
      cv: {
        ...state.cv,
        language,
        lastModified: Date.now(),
      },
    })),
}));
