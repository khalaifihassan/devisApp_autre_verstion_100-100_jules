import { useCVStore } from '../../store/useCVStore';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useTranslation } from 'react-i18next';
import { Plus, Trash2, Star } from 'lucide-react';

export const SkillsForm = () => {
  const { cv, addSkill, updateSkill, removeSkill } = useCVStore();
  const { t } = useTranslation();

  const handleAdd = () => {
    addSkill({ name: '', level: 3 });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-900">{t('skills')}</h2>
        <Button onClick={handleAdd} size="sm">
          <Plus className="w-4 h-4 mr-1" /> Ajouter
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cv.skills.map((skill) => (
          <div key={skill.id} className="p-4 border border-gray-200 rounded-lg flex items-center gap-4 bg-white shadow-sm">
            <div className="flex-1">
              <Input
                placeholder="Ex: React, Gestion de projet..."
                value={skill.name}
                onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
              />
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => updateSkill(skill.id, { level: lvl })}
                  className={`w-6 h-6 transition-colors ${lvl <= skill.level ? 'text-yellow-400' : 'text-gray-200'}`}
                >
                  <Star className="w-full h-full fill-current" />
                </button>
              ))}
            </div>
            <button
              onClick={() => removeSkill(skill.id)}
              className="text-gray-400 hover:text-red-500"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
