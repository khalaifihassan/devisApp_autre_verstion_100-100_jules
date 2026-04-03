import React from 'react';
import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';

export const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLng = i18n.language === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(nextLng);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-3 py-1.5 border rounded-md hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700"
      title="Changer de langue / Change language"
    >
      <Languages size={16} />
      <span>{i18n.language.toUpperCase()}</span>
    </button>
  );
};
