import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Trash2, Plus } from 'lucide-react';

export const SkillsForm: React.FC = () => {
  const { cv, addSkill, updateSkill, removeSkill } = useCVStore();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Compétences</h2>
        <Button size="sm" onClick={addSkill} className="gap-2">
          <Plus size={16} /> Ajouter
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {cv.skills.map((skill) => (
          <div key={skill.id} className="flex items-center gap-4">
            <Input
              label="Compétence"
              value={skill.name}
              onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
              className="flex-1"
            />
            <div className="w-32">
              <label className="text-xs font-medium text-slate-500">Niveau (1-5)</label>
              <input
                type="range"
                min="1"
                max="5"
                value={skill.level}
                onChange={(e) => updateSkill(skill.id, { level: parseInt(e.target.value) })}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
            <button
              onClick={() => removeSkill(skill.id)}
              className="mt-6 text-slate-400 hover:text-red-500"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
