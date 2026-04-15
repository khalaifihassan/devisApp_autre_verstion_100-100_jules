import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      "personalInfo": "Informations Personnelles",
      "experience": "Expériences",
      "education": "Formation",
      "skills": "Compétences",
      "firstName": "Prénom",
      "lastName": "Nom",
      "email": "E-mail",
      "phone": "Téléphone",
      "address": "Adresse",
      "jobTitle": "Titre du poste",
      "summary": "Résumé",
      "addExperience": "Ajouter une expérience",
      "addEducation": "Ajouter une formation",
      "addSkill": "Ajouter une compétence",
      "downloadPDF": "Télécharger en PDF",
      "save": "Sauvegarder",
      "templates": "Modèles",
      "settings": "Paramètres",
      "modern": "Moderne",
      "professional": "Professionnel",
      "minimalist": "Minimaliste",
      "creative": "Créatif",
      "student": "Étudiant",
      "tech": "Tech",
      "classic": "Classique"
    }
  },
  en: {
    translation: {
      "personalInfo": "Personal Information",
      "experience": "Experience",
      "education": "Education",
      "skills": "Skills",
      "firstName": "First Name",
      "lastName": "Last Name",
      "email": "Email",
      "phone": "Phone",
      "address": "Address",
      "jobTitle": "Job Title",
      "summary": "Summary",
      "addExperience": "Add Experience",
      "addEducation": "Add Education",
      "addSkill": "Add Skill",
      "downloadPDF": "Download PDF",
      "save": "Save",
      "templates": "Templates",
      "settings": "Settings",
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
    lng: 'fr',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
