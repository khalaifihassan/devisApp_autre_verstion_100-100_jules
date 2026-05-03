import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import { Button, Input } from '../common/UI';
import { Plus, Trash2, Star } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const SkillsForm: React.FC = () => {
  const { cvData, addSkill, updateSkill, removeSkill } = useCVStore();
  const { skills } = cvData;

  const handleAdd = () => {
    addSkill({
      id: uuidv4(),
      name: '',
      level: 3,
    });
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center border-b pb-4">
        <h2 className="text-xl font-bold text-gray-800">Compétences</h2>
        <Button size="sm" onClick={handleAdd} className="flex gap-2">
          <Plus size={16} /> Ajouter
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skills.map((skill) => (
          <div key={skill.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex-1">
              <Input
                label="Compétence"
                value={skill.name}
                onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
              />
              <div className="flex gap-2 mt-3">
                {[1, 2, 3, 4, 5].map((level) => (
                  <button
                    key={level}
                    onClick={() => updateSkill(skill.id, { level })}
                    className={`p-1 transition-colors ${
                      level <= skill.level ? 'text-yellow-500' : 'text-gray-300'
                    }`}
                  >
                    <Star size={16} fill={level <= skill.level ? 'currentColor' : 'none'} />
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => removeSkill(skill.id)}
              className="p-2 text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsForm;
