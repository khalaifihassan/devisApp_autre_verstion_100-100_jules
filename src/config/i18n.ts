import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// For now, we'll keep translations in this file.
// As the app grows, it's better to move them to separate JSON files.
const resources = {
  en: {
    translation: {
      "welcome": "Welcome to the CV Builder"
    }
  },
  fr: {
    translation: {
      "welcome": "Bienvenue sur l'outil de création de CV"
    }
  }
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: "fr", // default language
    fallbackLng: "en",

    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
