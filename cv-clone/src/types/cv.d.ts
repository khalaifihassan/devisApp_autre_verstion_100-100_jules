// src/types/cv.d.ts

// Represents the structure of a user's profile information
export interface Profile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  website: string;
}

// Represents a single work experience entry
export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  city: string;
  startDate: string;
  endDate: string;
  description: string;
}

// Represents a single education entry
export interface Education {
  id: string;
  degree: string;
  school: string;
  city: string;
  startDate: string;
  endDate: string;
  description: string;
}

// Represents a single skill entry
export interface Skill {
  id: string;
  name: string;
  level: 1 | 2 | 3 | 4 | 5; // Example: 1 for beginner, 5 for expert
}

// Represents a single language entry
export interface Language {
  id: string;
  name: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
}

import { TemplateID } from "../store/cvStore";

// Represents the overall structure of a CV
import { Timestamp } from 'firebase/firestore';

export interface CVData {
  id: string;
  userId: string;
  title: string;
  template: TemplateID;
  profile: Profile;
  summary: string;
  experiences: Experience[];
  educations: Education[];
  skills: Skill[];
  languages: Language[];
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

// Represents the customization options for a CV template
export interface TemplateOptions {
  fontFamily: string;
  colorScheme: string; // e.g., a hex value for the primary color
}
