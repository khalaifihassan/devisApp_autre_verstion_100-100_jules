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

export const EducationForm: React.FC = () => {
  const { t } = useTranslation();
  const education = useCVStore((state) => state.cv.education);
  const setCV = useCVStore((state) => state.setCV);
  const cv = useCVStore((state) => state.cv);
  const addEducation = useCVStore((state) => state.addEducation);
  const updateEducation = useCVStore((state) => state.updateEducation);
  const removeEducation = useCVStore((state) => state.removeEducation);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = education.findIndex((edu) => edu.id === active.id);
      const newIndex = education.findIndex((edu) => edu.id === over.id);

      const newEducation = arrayMove(education, oldIndex, newIndex);
      setCV({ ...cv, education: newEducation, updatedAt: Date.now() });
    }
  };

  return (
    <Card title={t('education')} className="mb-6">
      <div className="space-y-6">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={education.map(e => e.id)}
            strategy={verticalListSortingStrategy}
          >
            {education.map((edu, index) => (
              <SortableItem key={edu.id} id={edu.id}>
                <div className="p-4 border border-gray-200 rounded-lg bg-white">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm font-bold text-gray-500 uppercase">#{index + 1}</span>
                    <button
                      onClick={() => removeEducation(edu.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label={t('school')}
                      value={edu.school}
                      onChange={(e) => updateEducation(edu.id, { school: e.target.value })}
                      className="md:col-span-2"
                    />
                    <Input
                      label={t('degree')}
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                    />
                    <Input
                      label={t('field')}
                      value={edu.field}
                      onChange={(e) => updateEducation(edu.id, { field: e.target.value })}
                    />
                    <Input
                      label={t('startDate')}
                      value={edu.startDate}
                      onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                    />
                    <Input
                      label={t('endDate')}
                      value={edu.endDate}
                      onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                    />
                  </div>
                </div>
              </SortableItem>
            ))}
          </SortableContext>
        </DndContext>

        <Button
          variant="outline"
          onClick={addEducation}
          className="w-full border-dashed"
        >
          <Plus size={18} className="mr-2" />
          {t('add')} {t('education')}
        </Button>
      </div>
    </Card>
  );
};
