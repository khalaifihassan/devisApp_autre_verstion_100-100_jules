import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      "common": {
        "save": "Sauvegarder",
        "download": "Télécharger PDF",
        "personalInfo": "Informations Personnelles",
        "experience": "Expériences",
        "education": "Formation",
        "skills": "Compétences",
        "languages": "Langues",
        "hobbies": "Loisirs",
        "title": "Titre du CV"
      },
      "editor": {
        "firstName": "Prénom",
        "lastName": "Nom",
        "email": "E-mail",
        "phone": "Téléphone",
        "address": "Adresse",
        "city": "Ville",
        "summary": "Résumé professionnel",
        "jobTitle": "Titre du poste recherché",
        "company": "Entreprise",
        "position": "Poste",
        "startDate": "Date de début",
        "endDate": "Date de fin",
        "description": "Description",
        "school": "École",
        "degree": "Diplôme",
        "field": "Domaine d'études"
      }
    }
  },
  en: {
    translation: {
      "common": {
        "save": "Save",
        "download": "Download PDF",
        "personalInfo": "Personal Information",
        "experience": "Experiences",
        "education": "Education",
        "skills": "Skills",
        "languages": "Languages",
        "hobbies": "Hobbies",
        "title": "CV Title"
      },
      "editor": {
        "firstName": "First Name",
        "lastName": "Last Name",
        "email": "Email",
        "phone": "Phone",
        "address": "Address",
        "city": "City",
        "summary": "Professional summary",
        "jobTitle": "Target job title",
        "company": "Company",
        "position": "Position",
        "startDate": "Start Date",
        "endDate": "End Date",
        "description": "Description",
        "school": "School",
        "degree": "Degree",
        "field": "Field of study"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'fr',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
