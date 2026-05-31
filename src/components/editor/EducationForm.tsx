import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Plus, Trash2 } from 'lucide-react';

export const EducationForm: React.FC = () => {
  const educations = useCVStore((state) => state.cv.educations);
  const addEducation = useCVStore((state) => state.addEducation);
  const updateEducation = useCVStore((state) => state.updateEducation);
  const removeEducation = useCVStore((state) => state.removeEducation);

  return (
    <div className="space-y-6">
      {educations.map((edu) => (
        <div key={edu.id} className="p-4 border rounded-lg bg-gray-50 space-y-4 relative group">
          <button
            onClick={() => removeEducation(edu.id)}
            className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash2 size={18} />
          </button>

          <div className="grid grid-cols-2 gap-4">
            <Input label="École / Université" value={edu.school} onChange={(e) => updateEducation(edu.id, { school: e.target.value })} />
            <Input label="Diplôme" value={edu.degree} onChange={(e) => updateEducation(edu.id, { degree: e.target.value })} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input label="Date de début" value={edu.startDate} onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })} />
            <Input label="Date de fin" value={edu.endDate} onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })} />
          </div>
        </div>
      ))}

      <Button variant="secondary" className="w-full gap-2" onClick={addEducation}>
        <Plus size={18} /> Ajouter une formation
      </Button>
    </div>
  );
};
