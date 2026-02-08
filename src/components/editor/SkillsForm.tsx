import React, { useState } from 'react';
import { useCVStore } from '../../store/useCVStore';

const SkillsForm: React.FC = () => {
  const { cvData, addSkill, removeSkill } = useCVStore();
  const [newSkill, setNewSkill] = useState('');

  const handleAdd = () => {
    if (newSkill.trim()) {
      addSkill({
        id: crypto.randomUUID(),
        name: newSkill.trim(),
        level: 3,
      });
      setNewSkill('');
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
      <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
        <span className="p-2 bg-primary-100 text-primary-600 rounded-lg">🛠️</span>
        Compétences
      </h2>

      <div className="flex gap-2">
        <input
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
          className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
          placeholder="ex: React, Project Management..."
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg font-bold hover:bg-primary-700 transition-colors"
        >
          Ajouter
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {cvData.skills.map((skill) => (
          <span
            key={skill.id}
            className="group flex items-center gap-2 px-3 py-1.5 bg-gray-50 text-gray-700 rounded-full border border-gray-200 text-sm"
          >
            {skill.name}
            <button
              onClick={() => removeSkill(skill.id)}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillsForm;
