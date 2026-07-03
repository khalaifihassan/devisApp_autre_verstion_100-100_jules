export interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  title: string;
  photoUrl?: string;
  summary: string;
  website?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  location: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  location: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1-5
}

export interface CVTheme {
  primaryColor: string;
  fontFamily: 'Inter' | 'Merriweather' | 'Fira Code';
  templateId: string;
}

export interface CVData {
  id: string;
  userId?: string;
  title: string;
  lastModified: number;
  personalInfo: PersonalInfo;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  theme: CVTheme;
  language: 'fr' | 'en';
}

export type CVDataUpdate = Partial<CVData>;
