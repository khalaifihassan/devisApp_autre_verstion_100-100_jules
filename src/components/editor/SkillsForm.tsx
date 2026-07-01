import React from 'react';
import { useTranslation } from 'react-i18next';
import { useCVStore } from '../../store/useCVStore';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Plus, Trash2 } from 'lucide-react';

export const SkillsForm: React.FC = () => {
  const { t } = useTranslation();
  const skills = useCVStore((state) => state.cv.skills);
  const addSkill = useCVStore((state) => state.addSkill);
  const updateSkill = useCVStore((state) => state.updateSkill);
  const removeSkill = useCVStore((state) => state.removeSkill);

  return (
    <Card title={t('skills')} className="mb-6">
      <div className="space-y-4">
        {skills.map((skill) => (
          <div key={skill.id} className="flex items-center gap-4 p-3 border border-gray-100 rounded-md">
            <div className="flex-1">
              <Input
                label={t('skillName')}
                value={skill.name}
                onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
              />
            </div>
            <div className="w-32">
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('level')}</label>
              <select
                value={skill.level}
                onChange={(e) => updateSkill(skill.id, { level: parseInt(e.target.value) })}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
              >
                {[1, 2, 3, 4, 5].map((level) => (
                  <option key={level} value={level}>{level}/5</option>
                ))}
              </select>
            </div>
            <button
              onClick={() => removeSkill(skill.id)}
              className="mt-6 text-red-500 hover:text-red-700 transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}

        <Button
          variant="outline"
          onClick={addSkill}
          className="w-full border-dashed"
        >
          <Plus size={18} className="mr-2" />
          {t('add')} {t('skills')}
        </Button>
      </div>
    </Card>
  );
};
