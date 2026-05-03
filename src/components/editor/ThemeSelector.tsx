import React from 'react';
import { useCVStore } from '../../store/useCVStore';

const ThemeSelector: React.FC = () => {
  const { cvData, updateTheme } = useCVStore();
  const { theme } = cvData;

  const colors = [
    '#3b82f6', // Blue
    '#ef4444', // Red
    '#10b981', // Green
    '#f59e0b', // Amber
    '#8b5cf6', // Violet
    '#ec4899', // Pink
    '#1e293b', // Slate
    '#000000', // Black
  ];

  return (
    <div className="flex flex-col gap-6 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold text-gray-800 border-b pb-4">Apparence</h2>

      <div className="flex flex-col gap-3">
        <label className="text-sm font-semibold text-gray-700">Couleur principale</label>
        <div className="flex flex-wrap gap-3">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => updateTheme({ primaryColor: color })}
              className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                theme.primaryColor === color ? 'border-gray-800 scale-110' : 'border-transparent'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-700">Police</label>
          <select
            value={theme.fontFamily}
            onChange={(e) => updateTheme({ fontFamily: e.target.value as any })}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="sans">Sans Serif (Inter)</option>
            <option value="serif">Serif (Merriweather)</option>
            <option value="mono">Monospace (Fira Code)</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-700">Taille du texte</label>
          <select
            value={theme.fontSize}
            onChange={(e) => updateTheme({ fontSize: e.target.value as any })}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="small">Petit</option>
            <option value="medium">Moyen</option>
            <option value="large">Grand</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ThemeSelector;
