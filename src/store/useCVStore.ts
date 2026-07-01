import { create } from 'zustand';
import { CVData, PersonalInfo, Experience, Education, Skill } from '../types/cv';
import { v4 as uuidv4 } from 'uuid';

interface CVState {
  cv: CVData;
  setCV: (cv: CVData) => void;
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  addExperience: () => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  reorderExperiences: (indices: { oldIndex: number; newIndex: number }) => void;
  addEducation: () => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  addSkill: () => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  removeSkill: (id: string) => void;
  updateTheme: (theme: Partial<CVData['theme']>) => void;
}

const initialCV: CVData = {
  id: uuidv4(),
  title: 'Mon CV',
  personalInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    summary: '',
    jobTitle: '',
  },
  experiences: [],
  education: [],
  skills: [],
  theme: {
    templateId: 'moderne',
    primaryColor: '#3b82f6',
    fontFamily: 'Inter',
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
        cv: {
          ...state.cv,
          experiences: newExperiences,
          updatedAt: Date.now(),
        },
      };
    }),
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
        education: state.cv.education.map((e) =>
          e.id === id ? { ...e, ...edu } : e
        ),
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
        skills: [
          ...state.cv.skills,
          {
            id: uuidv4(),
            name: '',
            level: 3,
          },
        ],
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
}));
