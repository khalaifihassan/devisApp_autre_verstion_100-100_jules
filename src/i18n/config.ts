import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      personalInfo: 'Informations Personnelles',
      experience: 'Expérience Professionnelle',
      education: 'Formation',
      skills: 'Compétences',
      languages: 'Langues',
      interests: 'Centres d\'intérêt',
      summary: 'Résumé',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'Email',
      phone: 'Téléphone',
      address: 'Adresse',
      jobTitle: 'Intitulé du poste',
      company: 'Entreprise',
      startDate: 'Date de début',
      endDate: 'Date de fin',
      description: 'Description',
      school: 'École / Université',
      degree: 'Diplôme',
      save: 'Enregistrer',
      download: 'Télécharger PDF',
      preview: 'Aperçu',
      edit: 'Modifier',
    }
  },
  en: {
    translation: {
      personalInfo: 'Personal Information',
      experience: 'Professional Experience',
      education: 'Education',
      skills: 'Skills',
      languages: 'Languages',
      interests: 'Interests',
      summary: 'Summary',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email',
      phone: 'Phone',
      address: 'Address',
      jobTitle: 'Job Title',
      company: 'Company',
      startDate: 'Start Date',
      endDate: 'End Date',
      description: 'Description',
      school: 'School / University',
      degree: 'Degree',
      save: 'Save',
      download: 'Download PDF',
      preview: 'Preview',
      edit: 'Edit',
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'fr',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
