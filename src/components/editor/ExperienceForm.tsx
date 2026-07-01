import React from 'react';
import { useTranslation } from 'react-i18next';
import { useCVStore } from '../../store/useCVStore';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';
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
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { SortableItem } from './SortableItem';

export const ExperienceForm: React.FC = () => {
  const { t } = useTranslation();
  const experiences = useCVStore((state) => state.cv.experiences);
  const setCV = useCVStore((state) => state.setCV);
  const cv = useCVStore((state) => state.cv);
  const addExperience = useCVStore((state) => state.addExperience);
  const updateExperience = useCVStore((state) => state.updateExperience);
  const removeExperience = useCVStore((state) => state.removeExperience);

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

      const newExperiences = arrayMove(experiences, oldIndex, newIndex);
      setCV({ ...cv, experiences: newExperiences, updatedAt: Date.now() });
    }
  };

  return (
    <Card title={t('experience')} className="mb-6">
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
            {experiences.map((exp, index) => (
              <SortableItem key={exp.id} id={exp.id}>
                <div className="p-4 border border-gray-200 rounded-lg relative bg-white">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm font-bold text-gray-500 uppercase">#{index + 1}</span>
                    <button
                      onClick={() => removeExperience(exp.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label={t('company')}
                      value={exp.company}
                      onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                    />
                    <Input
                      label={t('position')}
                      value={exp.position}
                      onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                    />
                    <Input
                      label={t('startDate')}
                      value={exp.startDate}
                      onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                    />
                    <Input
                      label={t('endDate')}
                      value={exp.endDate}
                      onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                      disabled={exp.current}
                    />
                    <div className="md:col-span-2 flex items-center mb-2">
                      <input
                        type="checkbox"
                        id={`current-${exp.id}`}
                        checked={exp.current}
                        onChange={(e) => updateExperience(exp.id, { current: e.target.checked })}
                        className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      />
                      <label htmlFor={`current-${exp.id}`} className="ml-2 text-sm text-gray-700">
                        {t('current')}
                      </label>
                    </div>
                    <Input
                      label={t('description')}
                      value={exp.description}
                      onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                      multiline
                      className="md:col-span-2"
                    />
                  </div>
                </div>
              </SortableItem>
            ))}
          </SortableContext>
        </DndContext>

        <Button
          variant="outline"
          onClick={addExperience}
          className="w-full border-dashed"
        >
          <Plus size={18} className="mr-2" />
          {t('add')} {t('experience')}
        </Button>
      </div>
    </Card>
  );
};
