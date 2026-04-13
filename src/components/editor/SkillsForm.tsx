import { useCVStore } from '../../store/useCVStore';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useTranslation } from 'react-i18next';
import { Trash2, Plus, Star } from 'lucide-react';

export const SkillsForm = () => {
  const { t } = useTranslation();
  const { cv, addSkill, updateSkill, removeSkill } = useCVStore();

  return (
    <div className="space-y-6 p-6 bg-white rounded-lg shadow-sm border border-gray-100">
      <div className="flex justify-between items-center border-b pb-2">
        <h2 className="text-xl font-semibold text-gray-800">
          {t('sections.skills')}
        </h2>
        <Button onClick={addSkill} size="sm" variant="secondary" className="gap-2">
          <Plus size={16} /> {t('common.add')}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cv.skills.map((skill) => (
          <div key={skill.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50/50 flex flex-col gap-3">
            <Input
              label="Compétence"
              value={skill.name}
              onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
            />
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Niveau:</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((level) => (
                  <button
                    key={level}
                    onClick={() => updateSkill(skill.id, { level })}
                    className={`p-1 transition-colors ${
                      level <= skill.level ? 'text-yellow-500' : 'text-gray-300'
                    }`}
                  >
                    <Star size={16} fill={level <= skill.level ? 'currentColor' : 'none'} />
                  </button>
                ))}
              </div>
              <div className="ml-auto">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeSkill(skill.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={16} />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
