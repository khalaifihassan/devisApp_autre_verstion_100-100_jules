import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Trash2, Plus } from 'lucide-react';

export const EducationForm: React.FC = () => {
  const { cv, addEducation, updateEducation, removeEducation } = useCVStore();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Formation</h2>
        <Button size="sm" onClick={addEducation} className="gap-2">
          <Plus size={16} /> Ajouter
        </Button>
      </div>

      {cv.education.map((edu) => (
        <div key={edu.id} className="p-4 border border-slate-200 rounded-lg space-y-4 relative">
          <button
            onClick={() => removeEducation(edu.id)}
            className="absolute top-4 right-4 text-slate-400 hover:text-red-500"
          >
            <Trash2 size={18} />
          </button>

          <div className="grid grid-cols-2 gap-4 pr-8">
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

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-slate-700">Description</label>
            <textarea
              value={edu.description}
              onChange={(e) => updateEducation(edu.id, { description: e.target.value })}
              className="flex min-h-[80px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      ))}
    </div>
  );
};
