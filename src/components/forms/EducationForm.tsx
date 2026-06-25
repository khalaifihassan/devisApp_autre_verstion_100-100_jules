import { useCVStore } from '../../store/useCVStore';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useTranslation } from 'react-i18next';
import { Plus, Trash2 } from 'lucide-react';

export const EducationForm = () => {
  const { cv, addEducation, updateEducation, removeEducation } = useCVStore();
  const { t } = useTranslation();

  const handleAdd = () => {
    addEducation({
      school: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      description: '',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-900">{t('education')}</h2>
        <Button onClick={handleAdd} size="sm">
          <Plus className="w-4 h-4 mr-1" /> Ajouter
        </Button>
      </div>

      <div className="space-y-8">
        {cv.educations.map((edu) => (
          <div key={edu.id} className="p-4 border border-gray-200 rounded-lg relative bg-gray-50/50">
            <button
              onClick={() => removeEducation(edu.id)}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <Input
                label={t('school')}
                value={edu.school}
                onChange={(e) => updateEducation(edu.id, { school: e.target.value })}
              />
              <Input
                label={t('degree')}
                value={edu.degree}
                onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
              />
              <Input
                label={t('startDate')}
                type="month"
                value={edu.startDate}
                onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
              />
              <Input
                label={t('endDate')}
                type="month"
                value={edu.endDate}
                onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
