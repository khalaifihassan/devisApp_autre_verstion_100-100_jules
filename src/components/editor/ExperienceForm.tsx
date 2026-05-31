import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Plus, Trash2 } from 'lucide-react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { SortableItem } from './SortableItem';

export const ExperienceForm: React.FC = () => {
  const experiences = useCVStore((state) => state.cv.experiences);
  const addExperience = useCVStore((state) => state.addExperience);
  const updateExperience = useCVStore((state) => state.updateExperience);
  const removeExperience = useCVStore((state) => state.removeExperience);
  const reorderExperiences = useCVStore((state) => state.reorderExperiences);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = experiences.findIndex((exp) => exp.id === active.id);
      const newIndex = experiences.findIndex((exp) => exp.id === over.id);
      reorderExperiences(arrayMove(experiences, oldIndex, newIndex));
    }
  };

  return (
    <div className="space-y-6">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={experiences.map(e => e.id)}
          strategy={verticalListSortingStrategy}
        >
          {experiences.map((exp) => (
            <SortableItem key={exp.id} id={exp.id}>
              <div className="p-4 border rounded-lg bg-gray-50 space-y-4 relative group-item">
                <button
                  onClick={() => removeExperience(exp.id)}
                  className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500 opacity-0 group-hover-item:opacity-100 transition-opacity"
                >
                  <Trash2 size={18} />
                </button>

                <div className="grid grid-cols-2 gap-4">
                  <Input label="Entreprise" value={exp.company} onChange={(e) => updateExperience(exp.id, { company: e.target.value })} />
                  <Input label="Poste" value={exp.position} onChange={(e) => updateExperience(exp.id, { position: e.target.value })} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input label="Date de début" value={exp.startDate} onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })} placeholder="ex: 01/2020" />
                  <Input label="Date de fin" value={exp.endDate} onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })} placeholder="ex: Présent" />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">Description</label>
                  <textarea
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                    rows={3}
                    className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </SortableItem>
          ))}
        </SortableContext>
      </DndContext>

      <Button variant="secondary" className="w-full gap-2" onClick={addExperience}>
        <Plus size={18} /> Ajouter une expérience
      </Button>
    </div>
  );
};
