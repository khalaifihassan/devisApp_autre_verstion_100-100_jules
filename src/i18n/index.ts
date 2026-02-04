import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      fr: {
        translation: {
          'personal_info': 'Informations Personnelles',
          'experience': 'Expériences Professionnelles',
          'education': 'Formation',
          'skills': 'Compétences',
          'save': 'Sauvegarder',
          'export': 'Export PDF',
        }
      },
      en: {
        translation: {
          'personal_info': 'Personal Information',
          'experience': 'Work Experience',
          'education': 'Education',
          'skills': 'Skills',
          'save': 'Save',
          'export': 'Export PDF',
        }
      }
    },
    lng: 'fr',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
