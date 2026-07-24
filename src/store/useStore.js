import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { sampleData } from '../utils/sampleData';

const emptyData = {
  personalInfo: {
    fullName: '', title: '', email: '', phone: '',
    location: '', linkedin: '', github: '', website: '', summary: '',
  },
  experience: [],
  education: [],
  skills: { languages: [], frameworks: [], tools: [] },
  projects: [],
};

export const useStore = create(
  persist(
    (set) => ({
      resumeData: emptyData,
      isEditing: true,

      updatePersonalInfo: (data) =>
        set((state) => ({
          resumeData: { ...state.resumeData, personalInfo: { ...state.resumeData.personalInfo, ...data } },
        })),

      addExperience: (exp) =>
        set((state) => ({
          resumeData: { ...state.resumeData, experience: [...state.resumeData.experience, { id: crypto.randomUUID(), ...exp }] },
        })),
        
      updateExperience: (id, exp) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: state.resumeData.experience.map((e) => (e.id === id ? { ...e, ...exp } : e)),
          },
        })),

      removeExperience: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: state.resumeData.experience.filter((e) => e.id !== id),
          },
        })),

      addEducation: (edu) =>
        set((state) => ({
          resumeData: { ...state.resumeData, education: [...state.resumeData.education, { id: crypto.randomUUID(), ...edu }] },
        })),
        
      updateEducation: (id, edu) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.map((e) => (e.id === id ? { ...e, ...edu } : e)),
          },
        })),

      removeEducation: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.filter((e) => e.id !== id),
          },
        })),

      updateSkills: (category, skills) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: { ...state.resumeData.skills, [category]: skills },
          },
        })),

      addProject: (proj) =>
        set((state) => ({
          resumeData: { ...state.resumeData, projects: [...state.resumeData.projects, { id: crypto.randomUUID(), ...proj }] },
        })),
        
      updateProject: (id, proj) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.map((p) => (p.id === id ? { ...p, ...proj } : p)),
          },
        })),

      removeProject: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.filter((p) => p.id !== id),
          },
        })),

      loadSampleData: () => set({ resumeData: sampleData }),
      clearData: () => set({ resumeData: emptyData }),
      setIsEditing: (isEditing) => set({ isEditing }),
    }),
    {
      name: 'resume-storage',
    }
  )
);