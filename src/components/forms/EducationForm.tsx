import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import type { Education } from '../../types/cv';
import { useTranslation } from 'react-i18next';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface SortableItemProps {
  edu: Education;
  onUpdate: (id: string, edu: Education) => void;
  onRemove: (id: string) => void;
}

const SortableEducationItem: React.FC<SortableItemProps> = ({ edu, onUpdate, onRemove }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: edu.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="p-4 border border-gray-200 rounded-md space-y-3 relative bg-white"
    >
      <div className="flex justify-between items-start">
        <div {...attributes} {...listeners} className="cursor-move p-1 text-gray-400 hover:text-gray-600">
           ☰
        </div>
        <button
          onClick={() => onRemove(edu.id)}
          className="text-red-500 hover:text-red-700 text-sm"
        >
          Supprimer
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">École / Université</label>
          <input
            value={edu.school}
            onChange={(e) => onUpdate(edu.id, { ...edu, school: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Diplôme</label>
          <input
            value={edu.degree}
            onChange={(e) => onUpdate(edu.id, { ...edu, degree: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Date de début</label>
          <input
            type="month"
            value={edu.startDate}
            onChange={(e) => onUpdate(edu.id, { ...edu, startDate: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Date de fin</label>
          <input
            type="month"
            value={edu.endDate}
            onChange={(e) => onUpdate(edu.id, { ...edu, endDate: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
          />
        </div>
      </div>
    </div>
  );
};

const EducationForm: React.FC = () => {
  const { t } = useTranslation();
  const { cvData, addEducation, updateEducation, removeEducation, reorderEducations } = useCVStore();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = cvData.educations.findIndex((item) => item.id === active.id);
      const newIndex = cvData.educations.findIndex((item) => item.id === over.id);
      reorderEducations(oldIndex, newIndex);
    }
  };

  const handleAdd = () => {
    addEducation({
      id: crypto.randomUUID(),
      school: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      location: '',
    });
  };

  return (
    <div className="space-y-4 p-4 bg-white rounded-lg shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">{t('education')}</h2>
        <button onClick={handleAdd} className="btn btn-primary text-sm">
          + Ajouter
        </button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={cvData.educations.map(e => e.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-4">
            {cvData.educations.map((edu) => (
              <SortableEducationItem
                key={edu.id}
                edu={edu}
                onUpdate={updateEducation}
                onRemove={removeEducation}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default EducationForm;
