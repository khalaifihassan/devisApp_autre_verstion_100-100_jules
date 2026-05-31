import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      fr: {
        translation: {
          "experience": "Expérience Professionnelle",
          "education": "Formation",
          "skills": "Compétences",
          "personal_info": "Informations Personnelles",
          "save": "Enregistrer",
          "download_pdf": "Télécharger PDF",
          "templates": "Modèles",
          "theme": "Thème"
        }
      },
      en: {
        translation: {
          "experience": "Professional Experience",
          "education": "Education",
          "skills": "Skills",
          "personal_info": "Personal Information",
          "save": "Save",
          "download_pdf": "Download PDF",
          "templates": "Templates",
          "theme": "Theme"
        }
      }
    },
    lng: "fr",
    fallbackLng: "fr",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
