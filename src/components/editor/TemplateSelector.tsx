import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import type { TemplateType } from '../../types';

const templates: { id: TemplateType; name: string }[] = [
  { id: 'modern', name: 'Moderne' },
  { id: 'professional', name: 'Professionnel' },
  { id: 'minimal', name: 'Minimaliste' },
  { id: 'creative', name: 'Créatif' },
  { id: 'student', name: 'Étudiant' },
  { id: 'tech', name: 'Tech' },
  { id: 'classic', name: 'Classique' },
];

const TemplateSelector: React.FC = () => {
  const { cvData, setCVData } = useCVStore();

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
      <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
        <span className="p-2 bg-primary-100 text-primary-600 rounded-lg">🎨</span>
        Modèle de CV
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => setCVData({ templateId: template.id })}
            className={`px-4 py-3 rounded-lg border-2 text-sm font-bold transition-all ${
              cvData.templateId === template.id
                ? 'border-primary-600 bg-primary-50 text-primary-700'
                : 'border-gray-100 hover:border-primary-200 text-gray-600'
            }`}
          >
            {template.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;
