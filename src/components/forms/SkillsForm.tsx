import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Plus, Trash2 } from 'lucide-react';

export const SkillsForm: React.FC = () => {
  const { currentResume, updateResumeData } = useResumeStore();

  if (!currentResume) return null;
  const { skills } = currentResume.data;

  const handleAdd = () => {
    const newSkill = {
      id: crypto.randomUUID(),
      name: '',
      level: 3,
    };
    updateResumeData({ skills: [...skills, newSkill] });
  };

  const handleUpdate = (id: string, updates: any) => {
    updateResumeData({
      skills: skills.map(s => s.id === id ? { ...s, ...updates } : s)
    });
  };

  const handleRemove = (id: string) => {
    updateResumeData({
      skills: skills.filter(s => s.id !== id)
    });
  };

  return (
    <div className="space-y-4 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
      <div className="flex justify-between items-center border-b pb-2">
        <h3 className="text-lg font-semibold text-gray-800">Compétences</h3>
        <button
          onClick={handleAdd}
          className="p-1 bg-primary-500 text-white rounded-full hover:bg-primary-600 transition-colors"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="space-y-3">
        {skills.map((skill) => (
          <div key={skill.id} className="flex gap-4 items-center">
            <input
              type="text"
              value={skill.name}
              onChange={(e) => handleUpdate(skill.id, { name: e.target.value })}
              placeholder="Ex: React, Gestion de projet..."
              className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
            />
            <select
              value={skill.level}
              onChange={(e) => handleUpdate(skill.id, { level: parseInt(e.target.value) })}
              className="w-24 rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
            >
              {[1, 2, 3, 4, 5].map(lv => <option key={lv} value={lv}>Niveau {lv}</option>)}
            </select>
            <button
              onClick={() => handleRemove(skill.id)}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
