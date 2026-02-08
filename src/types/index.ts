export interface CVData {
  id?: string;
  userId?: string;
  title: string;
  templateId: string;
  personalInfo: PersonalInfo;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  languages: Language[];
  projects: Project[];
  updatedAt: number;
}

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  address: string;
  website: string;
  summary: string;
  photoUrl: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  current: boolean;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1 to 5
}

export interface Language {
  id: string;
  name: string;
  level: string; // e.g., Native, Fluent, Intermediate
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link: string;
}

export type TemplateType = 'modern' | 'professional' | 'minimal' | 'creative' | 'student' | 'tech' | 'classic';
