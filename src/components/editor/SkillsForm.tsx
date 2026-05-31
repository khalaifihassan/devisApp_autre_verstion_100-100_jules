import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Plus, Trash2 } from 'lucide-react';

export const SkillsForm: React.FC = () => {
  const skills = useCVStore((state) => state.cv.skills);
  const addSkill = useCVStore((state) => state.addSkill);
  const updateSkill = useCVStore((state) => state.updateSkill);
  const removeSkill = useCVStore((state) => state.removeSkill);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3">
        {skills.map((skill) => (
          <div key={skill.id} className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg group">
            <div className="flex-1">
              <Input
                label=""
                value={skill.name}
                onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                placeholder="ex: React.js"
                className="h-8"
              />
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((level) => (
                <button
                  key={level}
                  onClick={() => updateSkill(skill.id, { level })}
                  className={`w-6 h-6 rounded-full text-[10px] font-bold transition-colors ${
                    skill.level >= level ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
            <button
              onClick={() => removeSkill(skill.id)}
              className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
      <Button variant="secondary" size="sm" className="w-full gap-2" onClick={addSkill}>
        <Plus size={16} /> Ajouter une compétence
      </Button>
    </div>
  );
};
