import React from 'react';
import { useCVStore } from '../../store/cvStore';
import { Plus, Trash2, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { v4 as uuidv4 } from 'uuid';

const SkillsForm: React.FC = () => {
  const { t } = useTranslation();
  const { cvData, addSkill, updateSkill, removeSkill } = useCVStore();

  const handleAdd = () => {
    addSkill({
      id: uuidv4(),
      name: '',
      level: 3
    });
  };

  return (
    <div className="space-y-6 p-6 bg-white rounded-xl shadow-sm border border-slate-100">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-slate-800">{t('skills')}</h2>
        <button
          onClick={handleAdd}
          className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {cvData.skills.map((skill) => (
          <div key={skill.id} className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg group">
            <input
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-medium"
              placeholder="Ex: React.js"
              value={skill.name}
              onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
            />

            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => updateSkill(skill.id, { level: lvl })}
                  className={`transition-colors ${lvl <= skill.level ? 'text-yellow-400' : 'text-slate-200'}`}
                >
                  <Star size={16} fill={lvl <= skill.level ? 'currentColor' : 'none'} />
                </button>
              ))}
            </div>

            <button
              onClick={() => removeSkill(skill.id)}
              className="text-slate-300 hover:text-red-500 transition-colors"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsForm;
