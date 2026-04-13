import { useCVStore } from '../../store/useCVStore';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useTranslation } from 'react-i18next';
import { Trash2, Plus } from 'lucide-react';

export const EducationForm = () => {
  const { t } = useTranslation();
  const { cv, addEducation, updateEducation, removeEducation } = useCVStore();

  return (
    <div className="space-y-6 p-6 bg-white rounded-lg shadow-sm border border-gray-100">
      <div className="flex justify-between items-center border-b pb-2">
        <h2 className="text-xl font-semibold text-gray-800">
          {t('sections.education')}
        </h2>
        <Button onClick={addEducation} size="sm" variant="secondary" className="gap-2">
          <Plus size={16} /> {t('common.add')}
        </Button>
      </div>

      <div className="space-y-8">
        {cv.educations.map((edu) => (
          <div key={edu.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50/50 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="École / Université"
                value={edu.school}
                onChange={(e) => updateEducation(edu.id, { school: e.target.value })}
              />
              <Input
                label="Diplôme"
                value={edu.degree}
                onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
              />
              <Input
                label="Domaine d'études"
                value={edu.field}
                onChange={(e) => updateEducation(edu.id, { field: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Date de début"
                  value={edu.startDate}
                  onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                />
                <Input
                  label="Date de fin"
                  value={edu.endDate}
                  onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                />
              </div>
            </div>
            <div className="flex justify-end">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeEducation(edu.id)}
                className="text-red-500 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 size={16} />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
