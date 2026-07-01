import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      personalInfo: 'Informations Personnelles',
      experience: 'Expérience Professionnelle',
      education: 'Formation',
      skills: 'Compétences',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'E-mail',
      phone: 'Téléphone',
      address: 'Adresse',
      summary: 'Profil',
      jobTitle: 'Poste recherché',
      company: 'Entreprise',
      position: 'Poste',
      startDate: 'Date de début',
      endDate: 'Date de fin',
      current: 'Poste actuel',
      description: 'Description',
      school: 'École / Université',
      degree: 'Diplôme',
      field: 'Domaine d\'études',
      skillName: 'Nom de la compétence',
      level: 'Niveau',
      save: 'Enregistrer',
      download: 'Télécharger PDF',
      preview: 'Aperçu',
      edit: 'Modifier',
      delete: 'Supprimer',
      add: 'Ajouter',
      templates: 'Modèles',
      colors: 'Couleurs',
    },
  },
  en: {
    translation: {
      personalInfo: 'Personal Information',
      experience: 'Work Experience',
      education: 'Education',
      skills: 'Skills',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email',
      phone: 'Phone',
      address: 'Address',
      summary: 'Summary',
      jobTitle: 'Job Title',
      company: 'Company',
      position: 'Position',
      startDate: 'Start Date',
      endDate: 'End Date',
      current: 'Currently working here',
      description: 'Description',
      school: 'School / University',
      degree: 'Degree',
      field: 'Field of Study',
      skillName: 'Skill Name',
      level: 'Level',
      save: 'Save',
      download: 'Download PDF',
      preview: 'Preview',
      edit: 'Edit',
      delete: 'Delete',
      add: 'Add',
      templates: 'Templates',
      colors: 'Colors',
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'fr',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
