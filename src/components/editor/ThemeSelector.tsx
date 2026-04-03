import React from 'react';
import { useCVStore } from '../../store/useCVStore';

export const ThemeSelector: React.FC = () => {
  const { cvData, updateTheme } = useCVStore();

  const colors = [
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Red', value: '#ef4444' },
    { name: 'Green', value: '#10b981' },
    { name: 'Purple', value: '#8b5cf6' },
    { name: 'Slate', value: '#334155' },
    { name: 'Amber', value: '#f59e0b' },
  ];

  return (
    <div className="p-4 bg-gray-50 rounded-lg border flex flex-col gap-4">
      <h3 className="font-bold text-sm uppercase tracking-wider text-gray-500">Personnalisation</h3>

      <div>
        <label className="text-xs font-bold block mb-2">Couleur principale</label>
        <div className="flex flex-wrap gap-2">
          {colors.map(color => (
            <button
              key={color.value}
              onClick={() => updateTheme({ primaryColor: color.value })}
              className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${
                cvData.theme.primaryColor === color.value ? 'border-white ring-2 ring-blue-500 scale-110' : 'border-transparent'
              }`}
              style={{ backgroundColor: color.value }}
              title={color.name}
            />
          ))}
          <input
            type="color"
            value={cvData.theme.primaryColor}
            onChange={(e) => updateTheme({ primaryColor: e.target.value })}
            className="w-6 h-6 p-0 border-none bg-transparent cursor-pointer"
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-bold block mb-2">Police</label>
        <div className="flex gap-2">
          {(['sans', 'serif', 'mono'] as const).map(font => (
            <button
              key={font}
              onClick={() => updateTheme({ fontFamily: font })}
              className={`px-3 py-1 text-xs border rounded transition-colors ${
                cvData.theme.fontFamily === font ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {font.charAt(0).toUpperCase() + font.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
