import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import { Button, Input } from '../common/UI';
import { Plus, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const EducationForm: React.FC = () => {
  const { cvData, addEducation, updateEducation, removeEducation } = useCVStore();
  const { education } = cvData;

  const handleAdd = () => {
    addEducation({
      id: uuidv4(),
      school: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      description: '',
    });
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center border-b pb-4">
        <h2 className="text-xl font-bold text-gray-800">Formation</h2>
        <Button size="sm" onClick={handleAdd} className="flex gap-2">
          <Plus size={16} /> Ajouter
        </Button>
      </div>

      <div className="flex flex-col gap-8">
        {education.map((edu) => (
          <div key={edu.id} className="relative p-6 bg-gray-50 rounded-xl border border-gray-200 group">
            <button
              onClick={() => removeEducation(edu.id)}
              className="absolute -top-3 -right-3 p-2 bg-white text-red-500 rounded-full shadow-md hover:bg-red-50 transition-colors border border-gray-200"
            >
              <Trash2 size={16} />
            </button>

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
        ))}
      </div>
    </div>
  );
};

export default EducationForm;
