import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      "personal_info": "Informations Personnelles",
      "experience": "Expériences Professionnelles",
      "education": "Formation",
      "skills": "Compétences",
      "save": "Sauvegarder",
      "download_pdf": "Télécharger en PDF",
      "first_name": "Prénom",
      "last_name": "Nom",
      "job_title": "Titre du poste",
    }
  },
  en: {
    translation: {
      "personal_info": "Personal Information",
      "experience": "Work Experience",
      "education": "Education",
      "skills": "Skills",
      "save": "Save",
      "download_pdf": "Download PDF",
      "first_name": "First Name",
      "last_name": "Last Name",
      "job_title": "Job Title",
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
