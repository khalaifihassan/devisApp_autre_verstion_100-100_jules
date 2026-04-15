import React from 'react';
import { useCVStore } from '../../store/cvStore';
import Input from '../ui/Input';
import TextArea from '../ui/TextArea';
import { Plus, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { v4 as uuidv4 } from 'uuid';

const EducationForm: React.FC = () => {
  const { t } = useTranslation();
  const { cvData, addEducation, updateEducation, removeEducation } = useCVStore();

  const handleAdd = () => {
    addEducation({
      id: uuidv4(),
      school: '',
      degree: '',
      startDate: '',
      endDate: '',
      description: ''
    });
  };

  return (
    <div className="space-y-6 p-6 bg-white rounded-xl shadow-sm border border-slate-100">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-slate-800">{t('education')}</h2>
        <button
          onClick={handleAdd}
          className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="space-y-8">
        {cvData.educations.map((edu) => (
          <div key={edu.id} className="relative p-4 border border-slate-100 rounded-xl group bg-slate-50/50">
            <button
              onClick={() => removeEducation(edu.id)}
              className="absolute -right-2 -top-2 p-1.5 bg-white text-red-500 rounded-full shadow-md border border-red-50 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 size={14} />
            </button>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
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
              </div>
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
              <TextArea
                label="Description (Optionnel)"
                value={edu.description}
                onChange={(e) => updateEducation(edu.id, { description: e.target.value })}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationForm;
