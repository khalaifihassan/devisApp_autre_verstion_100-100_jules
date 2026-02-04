export interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  jobTitle: string;
  summary: string;
  photoUrl?: string;
  website?: string;
  linkedin?: string;
  github?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  city: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  current: boolean;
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
  level: string; // e.g., "Bilingue", "A1", etc.
}

export interface Interest {
  id: string;
  name: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  languages: Language[];
  interests: Interest[];
}

export interface Resume {
  id: string;
  userId: string;
  title: string;
  templateId: string;
  color: string;
  font: string;
  data: ResumeData;
  updatedAt: number;
}
