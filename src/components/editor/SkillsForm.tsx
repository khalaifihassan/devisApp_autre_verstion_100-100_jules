import React from 'react';
import { useTranslation } from 'react-i18next';
import { PlusCircle, Trash2, Star } from 'lucide-react';
import { useCVStore } from '../../store/useCVStore';

const SkillsForm: React.FC = () => {
  const { t } = useTranslation();
  const skills = useCVStore((state) => state.cv.skills);
  const addSkill = useCVStore((state) => state.addSkill);
  const updateSkill = useCVStore((state) => state.updateSkill);
  const removeSkill = useCVStore((state) => state.removeSkill);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
          {t('skills')}
        </h2>
        <button
          onClick={addSkill}
          className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
        >
          <PlusCircle size={18} />
          {t('add_skill')}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skills.map((skill) => (
          <div key={skill.id} className="flex flex-col p-4 bg-gray-50 rounded-lg border border-gray-100">
            <div className="flex justify-between items-center mb-3">
              <input
                type="text"
                value={skill.name}
                onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                placeholder={t('skill_name')}
                className="bg-transparent border-b border-gray-300 focus:border-blue-500 outline-none text-sm font-medium py-1 w-full mr-4"
              />
              <button
                onClick={() => removeSkill(skill.id)}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 uppercase font-bold tracking-tighter w-12">Niveau</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((level) => (
                  <button
                    key={level}
                    onClick={() => updateSkill(skill.id, { level })}
                    className={`p-1 transition-colors ${
                      level <= skill.level ? 'text-yellow-400' : 'text-gray-200'
                    } hover:text-yellow-300`}
                  >
                    <Star size={16} fill={level <= skill.level ? "currentColor" : "none"} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {skills.length === 0 && (
        <div className="text-center py-8 border-2 border-dashed border-gray-100 rounded-lg">
          <p className="text-gray-400 text-sm">{t('no_skills_added')}</p>
        </div>
      )}
    </div>
  );
};

export default SkillsForm;
