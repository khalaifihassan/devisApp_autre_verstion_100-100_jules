import { create } from 'zustand';
import type { Resume, ResumeData } from '../types/resume';

interface ResumeState {
  currentResume: Resume | null;
  setCurrentResume: (resume: Resume | null) => void;
  updateResumeData: (data: Partial<ResumeData>) => void;
  updatePersonalInfo: (info: Partial<Resume['data']['personalInfo']>) => void;
  addExperience: (experience: any) => void;
  updateExperience: (id: string, experience: any) => void;
  removeExperience: (id: string) => void;
  // Add other methods as needed
}

export const useResumeStore = create<ResumeState>((set) => ({
  currentResume: {
    id: 'draft',
    userId: 'guest',
    title: 'Nouveau CV',
    templateId: 'modern',
    color: '#0ea5e9',
    font: 'Inter',
    updatedAt: Date.now(),
    data: {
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
      education: [],
      skills: [],
      languages: [],
      interests: [],
    },
  },
  setCurrentResume: (resume) => set({ currentResume: resume }),
  updateResumeData: (data) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            data: { ...state.currentResume.data, ...data },
          }
        : null,
    })),
  updatePersonalInfo: (info) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            data: {
              ...state.currentResume.data,
              personalInfo: {
                ...state.currentResume.data.personalInfo,
                ...info,
              },
            },
          }
        : null,
    })),
  addExperience: (experience) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            data: {
              ...state.currentResume.data,
              experiences: [...state.currentResume.data.experiences, experience],
            },
          }
        : null,
    })),
  updateExperience: (id, experience) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            data: {
              ...state.currentResume.data,
              experiences: state.currentResume.data.experiences.map((exp) =>
                exp.id === id ? { ...exp, ...experience } : exp
              ),
            },
          }
        : null,
    })),
  removeExperience: (id) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            data: {
              ...state.currentResume.data,
              experiences: state.currentResume.data.experiences.filter(
                (exp) => exp.id !== id
              ),
            },
          }
        : null,
    })),
}));
