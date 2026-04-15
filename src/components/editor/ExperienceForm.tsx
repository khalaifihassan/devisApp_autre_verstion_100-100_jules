import React from 'react';
import { useCVStore } from '../../store/cvStore';
import Input from '../ui/Input';
import TextArea from '../ui/TextArea';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { v4 as uuidv4 } from 'uuid';

const ExperienceForm: React.FC = () => {
  const { t } = useTranslation();
  const { cvData, addExperience, updateExperience, removeExperience } = useCVStore();

  const handleAdd = () => {
    addExperience({
      id: uuidv4(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    });
  };

  return (
    <div className="space-y-6 p-6 bg-white rounded-xl shadow-sm border border-slate-100">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-slate-800">{t('experience')}</h2>
        <button
          onClick={handleAdd}
          className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="space-y-8">
        {cvData.experiences.map((exp) => (
          <div key={exp.id} className="relative p-4 border border-slate-100 rounded-xl group bg-slate-50/50">
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity">
              <GripVertical size={20} className="text-slate-400" />
            </div>

            <button
              onClick={() => removeExperience(exp.id)}
              className="absolute -right-2 -top-2 p-1.5 bg-white text-red-500 rounded-full shadow-md border border-red-50 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 size={14} />
            </button>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Entreprise"
                  value={exp.company}
                  onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                />
                <Input
                  label="Poste"
                  value={exp.position}
                  onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Date de début"
                  value={exp.startDate}
                  onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                />
                <Input
                  label="Date de fin"
                  disabled={exp.current}
                  value={exp.endDate}
                  onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id={`current-${exp.id}`}
                  checked={exp.current}
                  onChange={(e) => updateExperience(exp.id, { current: e.target.checked })}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor={`current-${exp.id}`} className="text-xs font-medium text-slate-600">Poste actuel</label>
              </div>
              <TextArea
                label="Description"
                value={exp.description}
                onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceForm;
