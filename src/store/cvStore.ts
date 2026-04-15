import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CVData, PersonalInfo, Experience, Education, Skill } from '../types/cv';
import { v4 as uuidv4 } from 'uuid';

interface CVState {
  cvData: CVData;
  setCVData: (data: Partial<CVData>) => void;
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  addExperience: (exp: Experience) => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  reorderExperiences: (experiences: Experience[]) => void;
  addEducation: (edu: Education) => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  reorderEducations: (educations: Education[]) => void;
  addSkill: (skill: Skill) => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  removeSkill: (id: string) => void;
  resetCV: () => void;
}

const initialCVData: CVData = {
  id: uuidv4(),
  title: 'Mon CV',
  templateId: 'modern',
  language: 'fr',
  theme: {
    primaryColor: '#3b82f6',
    fontFamily: 'sans',
  },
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
  updatedAt: Date.now(),
};

export const useCVStore = create<CVState>()(
  persist(
    (set) => ({
      cvData: initialCVData,
      setCVData: (data) =>
        set((state) => ({
          cvData: { ...state.cvData, ...data, updatedAt: Date.now() },
        })),
      updatePersonalInfo: (info) =>
        set((state) => ({
          cvData: {
            ...state.cvData,
            personalInfo: { ...state.cvData.personalInfo, ...info },
            updatedAt: Date.now(),
          },
        })),
      addExperience: (exp) =>
        set((state) => ({
          cvData: {
            ...state.cvData,
            experiences: [...state.cvData.experiences, exp],
            updatedAt: Date.now(),
          },
        })),
      updateExperience: (id, exp) =>
        set((state) => ({
          cvData: {
            ...state.cvData,
            experiences: state.cvData.experiences.map((e) =>
              e.id === id ? { ...e, ...exp } : e
            ),
            updatedAt: Date.now(),
          },
        })),
      removeExperience: (id) =>
        set((state) => ({
          cvData: {
            ...state.cvData,
            experiences: state.cvData.experiences.filter((e) => e.id !== id),
            updatedAt: Date.now(),
          },
        })),
      reorderExperiences: (experiences) =>
        set((state) => ({
          cvData: { ...state.cvData, experiences, updatedAt: Date.now() },
        })),
      addEducation: (edu) =>
        set((state) => ({
          cvData: {
            ...state.cvData,
            educations: [...state.cvData.educations, edu],
            updatedAt: Date.now(),
          },
        })),
      updateEducation: (id, edu) =>
        set((state) => ({
          cvData: {
            ...state.cvData,
            educations: state.cvData.educations.map((e) =>
              e.id === id ? { ...e, ...edu } : e
            ),
            updatedAt: Date.now(),
          },
        })),
      removeEducation: (id) =>
        set((state) => ({
          cvData: {
            ...state.cvData,
            educations: state.cvData.educations.filter((e) => e.id !== id),
            updatedAt: Date.now(),
          },
        })),
      reorderEducations: (educations) =>
        set((state) => ({
          cvData: { ...state.cvData, educations, updatedAt: Date.now() },
        })),
      addSkill: (skill) =>
        set((state) => ({
          cvData: {
            ...state.cvData,
            skills: [...state.cvData.skills, skill],
            updatedAt: Date.now(),
          },
        })),
      updateSkill: (id, skill) =>
        set((state) => ({
          cvData: {
            ...state.cvData,
            skills: state.cvData.skills.map((s) =>
              s.id === id ? { ...s, ...skill } : s
            ),
            updatedAt: Date.now(),
          },
        })),
      removeSkill: (id) =>
        set((state) => ({
          cvData: {
            ...state.cvData,
            skills: state.cvData.skills.filter((s) => s.id !== id),
            updatedAt: Date.now(),
          },
        })),
      resetCV: () => set({ cvData: { ...initialCVData, id: uuidv4() } }),
    }),
    {
      name: 'cv-storage',
    }
  )
);
