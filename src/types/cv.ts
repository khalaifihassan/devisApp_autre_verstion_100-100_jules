export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1-5
}

export interface CVTheme {
  primaryColor: string;
  fontFamily: 'sans' | 'serif' | 'mono';
  templateId: string;
}

export interface CVData {
  id: string;
  userId?: string;
  title: string;
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    title: string;
    summary: string;
    photoUrl?: string;
  };
  experiences: Experience[];
  educations: Education[];
  skills: Skill[];
  theme: CVTheme;
  updatedAt: number;
}
