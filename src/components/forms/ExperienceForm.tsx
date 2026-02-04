import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import type { Experience } from '../../types/cv';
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
  exp: Experience;
  onUpdate: (id: string, exp: Experience) => void;
  onRemove: (id: string) => void;
}

const SortableExperienceItem: React.FC<SortableItemProps> = ({ exp, onUpdate, onRemove }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: exp.id });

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
          onClick={() => onRemove(exp.id)}
          className="text-red-500 hover:text-red-700 text-sm"
        >
          Supprimer
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Entreprise</label>
          <input
            value={exp.company}
            onChange={(e) => onUpdate(exp.id, { ...exp, company: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Poste</label>
          <input
            value={exp.position}
            onChange={(e) => onUpdate(exp.id, { ...exp, position: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Date de début</label>
          <input
            type="month"
            value={exp.startDate}
            onChange={(e) => onUpdate(exp.id, { ...exp, startDate: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Date de fin</label>
          <input
            type="month"
            value={exp.endDate}
            onChange={(e) => onUpdate(exp.id, { ...exp, endDate: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea
            value={exp.description}
            onChange={(e) => onUpdate(exp.id, { ...exp, description: e.target.value })}
            rows={3}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
          />
        </div>
      </div>
    </div>
  );
};

const ExperienceForm: React.FC = () => {
  const { t } = useTranslation();
  const { cvData, addExperience, updateExperience, removeExperience, reorderExperiences } = useCVStore();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = cvData.experiences.findIndex((item) => item.id === active.id);
      const newIndex = cvData.experiences.findIndex((item) => item.id === over.id);
      reorderExperiences(oldIndex, newIndex);
    }
  };

  const handleAdd = () => {
    addExperience({
      id: crypto.randomUUID(),
      company: '',
      position: '',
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
        <h2 className="text-xl font-bold">{t('experience')}</h2>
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
          items={cvData.experiences.map(e => e.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-4">
            {cvData.experiences.map((exp) => (
              <SortableExperienceItem
                key={exp.id}
                exp={exp}
                onUpdate={updateExperience}
                onRemove={removeExperience}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default ExperienceForm;
