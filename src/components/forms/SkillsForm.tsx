import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import type { Skill } from '../../types/cv';
import { useTranslation } from 'react-i18next';

const SkillsForm: React.FC = () => {
  const { t } = useTranslation();
  const { cvData, addSkill, updateSkill, removeSkill } = useCVStore();

  const handleAdd = () => {
    const newSkill: Skill = {
      id: crypto.randomUUID(),
      name: '',
      level: 3,
    };
    addSkill(newSkill);
  };

  return (
    <div className="space-y-4 p-4 bg-white rounded-lg shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">{t('skills')}</h2>
        <button
          onClick={handleAdd}
          className="btn btn-primary text-sm"
        >
          + Ajouter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cvData.skills.map((skill) => (
          <div key={skill.id} className="flex items-center gap-3 p-2 border border-gray-100 rounded-md">
            <input
              placeholder="Nom de la compétence"
              value={skill.name}
              onChange={(e) => updateSkill(skill.id, { ...skill, name: e.target.value })}
              className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
            />
            <select
              value={skill.level}
              onChange={(e) => updateSkill(skill.id, { ...skill, level: parseInt(e.target.value) })}
              className="rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
            >
              <option value={1}>Débutant</option>
              <option value={2}>Intermédiaire</option>
              <option value={3}>Avancé</option>
              <option value={4}>Expert</option>
              <option value={5}>Maître</option>
            </select>
            <button
              onClick={() => removeSkill(skill.id)}
              className="text-red-500 hover:text-red-700"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsForm;
