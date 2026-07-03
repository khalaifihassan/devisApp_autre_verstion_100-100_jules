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

const EducationForm: React.FC = () => {
  const { t } = useTranslation();
  const education = useCVStore((state) => state.cv.education);
  const addEducation = useCVStore((state) => state.addEducation);
  const updateEducation = useCVStore((state) => state.updateEducation);
  const removeEducation = useCVStore((state) => state.removeEducation);
  const reorderEducation = useCVStore((state) => state.reorderEducation);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = education.findIndex((e) => e.id === active.id);
      const newIndex = education.findIndex((e) => e.id === over.id);
      reorderEducation(arrayMove(education, oldIndex, newIndex));
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
          {t('education')}
        </h2>
        <button
          onClick={addEducation}
          className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
        >
          <PlusCircle size={18} />
          {t('add_education')}
        </button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={education.map(e => e.id)}
          strategy={verticalListSortingStrategy}
        >
          {education.map((edu) => (
            <SortableItem
              key={edu.id}
              id={edu.id}
              onRemove={() => removeEducation(edu.id)}
            >
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label={t('school')}
                  value={edu.school}
                  onChange={(e) => updateEducation(edu.id, { school: e.target.value })}
                />
                <Input
                  label={t('degree')}
                  value={edu.degree}
                  onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                />
                <Input
                  label={t('field_of_study')}
                  value={edu.field}
                  onChange={(e) => updateEducation(edu.id, { field: e.target.value })}
                />
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    label={t('start_date')}
                    value={edu.startDate}
                    onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                    placeholder="AAAA"
                  />
                  <Input
                    label={t('end_date')}
                    value={edu.endDate}
                    onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                    placeholder="AAAA"
                  />
                </div>
              </div>
            </SortableItem>
          ))}
        </SortableContext>
      </DndContext>

      {education.length === 0 && (
        <div className="text-center py-8 border-2 border-dashed border-gray-100 rounded-lg">
          <p className="text-gray-400 text-sm">{t('no_education_added')}</p>
        </div>
      )}
    </div>
  );
};

export default EducationForm;
