import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      personalInfo: 'Informations Personnelles',
      experience: 'Expérience Professionnelle',
      education: 'Formation',
      skills: 'Compétences',
      save: 'Enregistrer',
      download: 'Télécharger PDF',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'Email',
      phone: 'Téléphone',
      address: 'Adresse',
      jobTitle: 'Titre du poste',
      summary: 'Résumé',
      company: 'Entreprise',
      position: 'Poste',
      startDate: 'Date de début',
      endDate: 'Date de fin',
      description: 'Description',
      school: 'École / Université',
      degree: 'Diplôme',
      field: 'Domaine d\'études',
      skillName: 'Nom de la compétence',
      skillLevel: 'Niveau',
    },
  },
  en: {
    translation: {
      personalInfo: 'Personal Information',
      experience: 'Work Experience',
      education: 'Education',
      skills: 'Skills',
      save: 'Save',
      download: 'Download PDF',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email',
      phone: 'Phone',
      address: 'Address',
      jobTitle: 'Job Title',
      summary: 'Summary',
      company: 'Company',
      position: 'Position',
      startDate: 'Start Date',
      endDate: 'End Date',
      description: 'Description',
      school: 'School / University',
      degree: 'Degree',
      field: 'Field of Study',
      skillName: 'Skill Name',
      skillLevel: 'Level',
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'fr',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
