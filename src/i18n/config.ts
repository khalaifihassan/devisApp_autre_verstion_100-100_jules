import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      common: {
        save: 'Sauvegarder',
        cancel: 'Annuler',
        delete: 'Supprimer',
        edit: 'Modifier',
        add: 'Ajouter',
        loading: 'Chargement...',
        download: 'Télécharger PDF',
      },
      nav: {
        dashboard: 'Tableau de bord',
        editor: 'Éditeur',
        login: 'Connexion',
        logout: 'Déconnexion',
      },
      sections: {
        personalInfo: 'Informations Personnelles',
        experience: 'Expériences Professionnelles',
        education: 'Formations',
        skills: 'Compétences',
        languages: 'Langues',
      },
    },
  },
  en: {
    translation: {
      common: {
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        edit: 'Edit',
        add: 'Add',
        loading: 'Loading...',
        download: 'Download PDF',
      },
      nav: {
        dashboard: 'Dashboard',
        editor: 'Editor',
        login: 'Login',
        logout: 'Logout',
      },
      sections: {
        personalInfo: 'Personal Information',
        experience: 'Professional Experience',
        education: 'Education',
        skills: 'Skills',
        languages: 'Languages',
      },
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
