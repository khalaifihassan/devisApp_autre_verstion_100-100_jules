import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Trash2, Plus } from 'lucide-react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { SortableItem } from './SortableItem';

export const ExperienceForm: React.FC = () => {
  const { cv, addExperience, updateExperience, removeExperience, setCV } = useCVStore();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = cv.experience.findIndex((e) => e.id === active.id);
      const newIndex = cv.experience.findIndex((e) => e.id === over.id);
      setCV({
        ...cv,
        experience: arrayMove(cv.experience, oldIndex, newIndex),
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Expérience Professionnelle</h2>
        <Button size="sm" onClick={addExperience} className="gap-2">
          <Plus size={16} /> Ajouter
        </Button>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={cv.experience.map(e => e.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-6">
            {cv.experience.map((exp) => (
              <SortableItem key={exp.id} id={exp.id}>
                <div className="p-4 border border-slate-200 rounded-lg space-y-4 relative bg-white">
                  <button
                    onClick={() => removeExperience(exp.id)}
                    className="absolute top-4 right-4 text-slate-400 hover:text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>

                  <div className="grid grid-cols-2 gap-4 pr-8">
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
                      value={exp.endDate}
                      onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                      disabled={exp.current}
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id={`current-${exp.id}`}
                      checked={exp.current}
                      onChange={(e) => updateExperience(exp.id, { current: e.target.checked })}
                    />
                    <label htmlFor={`current-${exp.id}`} className="text-sm text-slate-600">
                      Poste actuel
                    </label>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-slate-700">Description</label>
                    <textarea
                      value={exp.description}
                      onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                      className="flex min-h-[80px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </SortableItem>
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
};
