import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      personalInfo: 'Informations Personnelles',
      experience: 'Expérience Professionnelle',
      education: 'Formation',
      skills: 'Compétences',
      summary: 'Profil',
      contact: 'Contact',
      languages: 'Langues',
      hobbies: 'Loisirs',
      save: 'Enregistrer',
      download: 'Télécharger PDF',
      templates: 'Modèles',
      edit: 'Modifier',
      preview: 'Aperçu',
    },
  },
  en: {
    translation: {
      personalInfo: 'Personal Information',
      experience: 'Professional Experience',
      education: 'Education',
      skills: 'Skills',
      summary: 'Profile',
      contact: 'Contact',
      languages: 'Languages',
      hobbies: 'Interests',
      save: 'Save',
      download: 'Download PDF',
      templates: 'Templates',
      edit: 'Edit',
      preview: 'Preview',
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
