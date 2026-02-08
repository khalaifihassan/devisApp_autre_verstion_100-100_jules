import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      'app_title': 'CV Builder',
      'login': 'Connexion',
      'signup': 'S\'inscrire',
      'logout': 'Déconnexion',
      'dashboard': 'Tableau de bord',
      'editor': 'Éditeur',
      'save': 'Enregistrer',
      'download_pdf': 'Télécharger PDF',
      'personal_info': 'Informations Personnelles',
      'experience': 'Expérience Professionnelle',
      'education': 'Formation',
      'skills': 'Compétences',
      'languages': 'Langues',
      'projects': 'Projets',
      'templates': 'Modèles',
      'modern': 'Moderne',
      'professional': 'Professionnel',
      'minimal': 'Minimaliste',
      'creative': 'Créatif',
      'student': 'Étudiant',
      'tech': 'Tech',
      'classic': 'Classique',
    }
  },
  en: {
    translation: {
      'app_title': 'CV Builder',
      'login': 'Login',
      'signup': 'Sign Up',
      'logout': 'Logout',
      'dashboard': 'Dashboard',
      'editor': 'Editor',
      'save': 'Save',
      'download_pdf': 'Download PDF',
      'personal_info': 'Personal Information',
      'experience': 'Work Experience',
      'education': 'Education',
      'skills': 'Skills',
      'languages': 'Languages',
      'projects': 'Projects',
      'templates': 'Templates',
      'modern': 'Modern',
      'professional': 'Professional',
      'minimal': 'Minimalist',
      'creative': 'Creative',
      'student': 'Student',
      'tech': 'Tech',
      'classic': 'Classic',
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
