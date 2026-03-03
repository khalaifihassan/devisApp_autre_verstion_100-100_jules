import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import { templates } from '../../templates';

export const TemplateSelector: React.FC = () => {
  const { cvData, setTemplate } = useCVStore();

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Choisir un modèle</h2>
      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
        {templates.map((t) => (
          <button
            key={t.id}
            onClick={() => setTemplate(t.id)}
            className={`px-3 py-2 rounded text-xs font-bold transition ${
              cvData.templateId === t.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>
    </div>
  );
};
