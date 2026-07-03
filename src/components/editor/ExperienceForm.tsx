import React from 'react';
import { useTranslation } from 'react-i18next';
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
import { PlusCircle } from 'lucide-react';
import { useCVStore } from '../../store/useCVStore';
import SortableItem from './SortableItem';
import Input from './Input';

const ExperienceForm: React.FC = () => {
  const { t } = useTranslation();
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
      const oldIndex = experiences.findIndex((e) => e.id === active.id);
      const newIndex = experiences.findIndex((e) => e.id === over.id);
      reorderExperiences(arrayMove(experiences, oldIndex, newIndex));
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
          {t('experience')}
        </h2>
        <button
          onClick={addExperience}
          className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
        >
          <PlusCircle size={18} />
          {t('add_experience')}
        </button>
      </div>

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
            <SortableItem
              key={exp.id}
              id={exp.id}
              onRemove={() => removeExperience(exp.id)}
            >
              <div className="grid grid-cols-2 gap-4">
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
                  label={t('start_date')}
                  value={exp.startDate}
                  onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                  placeholder="MM/AAAA"
                />
                <Input
                  label={t('end_date')}
                  value={exp.endDate}
                  onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                  disabled={exp.current}
                  placeholder={exp.current ? t('present') : "MM/AAAA"}
                />
                <div className="col-span-2 flex items-center gap-2 mb-4">
                  <input
                    type="checkbox"
                    id={`current-${exp.id}`}
                    checked={exp.current}
                    onChange={(e) => updateExperience(exp.id, { current: e.target.checked })}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor={`current-${exp.id}`} className="text-sm text-gray-700">
                    {t('current_job')}
                  </label>
                </div>
                <div className="col-span-2">
                  <Input
                    label={t('description')}
                    textarea
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                  />
                </div>
              </div>
            </SortableItem>
          ))}
        </SortableContext>
      </DndContext>

      {experiences.length === 0 && (
        <div className="text-center py-8 border-2 border-dashed border-gray-100 rounded-lg">
          <p className="text-gray-400 text-sm">{t('no_experience_added')}</p>
        </div>
      )}
    </div>
  );
};

export default ExperienceForm;
