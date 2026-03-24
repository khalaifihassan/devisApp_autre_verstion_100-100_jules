import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      "personal_info": "Informations Personnelles",
      "experience": "Expériences Professionnelles",
      "education": "Formations",
      "skills": "Compétences",
      "languages": "Langues",
      "export_pdf": "Exporter en PDF",
      "save": "Enregistrer",
      "edit": "Modifier",
      "delete": "Supprimer",
      "duplicate": "Dupliquer",
      "templates": "Modèles",
      "modern": "Moderne",
      "professional": "Professionnel",
      "minimalist": "Minimaliste",
      "creative": "Créatif",
      "student": "Étudiant",
      "tech": "Technique",
      "classic": "Classique"
    }
  },
  en: {
    translation: {
      "personal_info": "Personal Information",
      "experience": "Professional Experience",
      "education": "Education",
      "skills": "Skills",
      "languages": "Languages",
      "export_pdf": "Export PDF",
      "save": "Save",
      "edit": "Edit",
      "delete": "Delete",
      "duplicate": "Duplicate",
      "templates": "Templates",
      "modern": "Modern",
      "professional": "Professional",
      "minimalist": "Minimalist",
      "creative": "Creative",
      "student": "Student",
      "tech": "Tech",
      "classic": "Classic"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "fr",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
