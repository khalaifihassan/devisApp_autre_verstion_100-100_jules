import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useCVStore } from '../../store/useCVStore';

const ThemeSelector: React.FC = () => {
  const { t } = useTranslation();
  const theme = useCVStore((state) => state.cv.theme);
  const updateTheme = useCVStore((state) => state.updateTheme);

  const colors = [
    '#3b82f6', // blue
    '#ef4444', // red
    '#10b981', // emerald
    '#f59e0b', // amber
    '#8b5cf6', // violet
    '#ec4899', // pink
    '#1f2937', // gray-800
  ];

  const templates = [
    { id: 'moderne', name: 'Moderne' },
    { id: 'professionnel', name: 'Professionnel' },
    { id: 'minimaliste', name: 'Minimaliste' },
    { id: 'creatif', name: 'Créatif' },
    { id: 'etudiant', name: 'Étudiant' },
    { id: 'tech', name: 'Tech' },
    { id: 'classique', name: 'Classique' },
  ];

  const fonts = [
    { id: 'Inter', name: 'Sans (Inter)' },
    { id: 'Merriweather', name: 'Serif (Merriweather)' },
    { id: 'Fira Code', name: 'Mono (Fira Code)' },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
        {t('appearance')}
      </h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">{t('template')}</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {templates.map((tpl) => (
              <button
                key={tpl.id}
                onClick={() => updateTheme({ templateId: tpl.id })}
                className={`px-3 py-2 text-sm rounded-md border transition-all ${
                  theme.templateId === tpl.id
                    ? 'border-blue-500 bg-blue-50 text-blue-700 font-bold'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
              >
                {tpl.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">{t('color')}</label>
          <div className="flex flex-wrap gap-3">
            {colors.map((color) => (
              <motion.button
                key={color}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => updateTheme({ primaryColor: color })}
                className={`w-8 h-8 rounded-full border-2 ${
                  theme.primaryColor === color ? 'border-white ring-2 ring-blue-500' : 'border-transparent'
                }`}
                style={{ backgroundColor: color }}
                aria-label={`Color ${color}`}
              />
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">{t('font')}</label>
          <div className="flex flex-wrap gap-2">
            {fonts.map((font) => (
              <button
                key={font.id}
                onClick={() => updateTheme({ fontFamily: font.id as any })}
                className={`px-4 py-2 text-sm rounded-md border transition-all ${
                  theme.fontFamily === font.id
                    ? 'border-blue-500 bg-blue-50 text-blue-700 font-bold'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
                style={{ fontFamily: font.id }}
              >
                {font.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeSelector;
