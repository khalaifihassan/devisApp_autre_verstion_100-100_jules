import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useCVStore } from '../../store/useCVStore';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Plus, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { SortableItem } from './SortableItem';
import { ThemeSelector } from './ThemeSelector';

export const CVForm: React.FC = () => {
  const { t } = useTranslation();
  const {
    cvData,
    updatePersonalInfo,
    addExperience,
    updateExperience,
    removeExperience,
    reorderExperiences,
    addSkill,
    updateSkill,
    removeSkill,
    reorderSkills
  } = useCVStore();

  const { register, watch } = useForm({
    defaultValues: cvData
  });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const personalInfo = watch('personalInfo');
  useEffect(() => {
    if (personalInfo) {
      updatePersonalInfo(personalInfo);
    }
  }, [personalInfo, updatePersonalInfo]);

  const handleDragEndExp = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = cvData.experiences.findIndex(i => i.id === active.id);
      const newIndex = cvData.experiences.findIndex(i => i.id === over.id);
      reorderExperiences(arrayMove(cvData.experiences, oldIndex, newIndex));
    }
  };

  const handleDragEndSkills = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = cvData.skills.findIndex(i => i.id === active.id);
      const newIndex = cvData.skills.findIndex(i => i.id === over.id);
      reorderSkills(arrayMove(cvData.skills, oldIndex, newIndex));
    }
  };

  return (
    <div className="w-full max-w-2xl bg-white p-8 flex flex-col gap-10 overflow-y-auto max-h-[calc(100vh-100px)]">
      <ThemeSelector />

      <section>
        <h2 className="text-xl font-bold mb-4">{t('common.personalInfo')}</h2>
        <div className="grid grid-cols-2 gap-4">
          <Input label={t('editor.firstName')} {...register('personalInfo.firstName')} />
          <Input label={t('editor.lastName')} {...register('personalInfo.lastName')} />
          <Input label={t('editor.jobTitle')} className="col-span-2" {...register('personalInfo.jobTitle')} />
          <Input label={t('editor.email')} {...register('personalInfo.email')} />
          <Input label={t('editor.phone')} {...register('personalInfo.phone')} />
          <Input label={t('editor.city')} {...register('personalInfo.city')} />
          <Input label={t('editor.address')} {...register('personalInfo.address')} />
          <div className="col-span-2 flex flex-col gap-1">
            <label className="text-sm font-medium">{t('editor.summary')}</label>
            <textarea
              {...register('personalInfo.summary')}
              className="px-3 py-2 border rounded-md h-24 focus:outline-none focus:ring-2 focus:ring-blue-500 border-gray-300"
            />
          </div>
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">{t('common.experience')}</h2>
          <Button size="sm" onClick={addExperience}><Plus size={16} /> Ajouter</Button>
        </div>

        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEndExp}>
          <SortableContext items={cvData.experiences.map(e => e.id)} strategy={verticalListSortingStrategy}>
            {cvData.experiences.map((exp) => (
              <SortableItem key={exp.id} id={exp.id}>
                <div className="p-4 flex flex-col gap-4 relative">
                  <button
                    onClick={() => removeExperience(exp.id)}
                    className="absolute top-4 right-4 text-red-500 hover:text-red-700 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                  <div className="grid grid-cols-2 gap-4 mr-8">
                    <Input
                      label={t('editor.company')}
                      value={exp.company}
                      onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                    />
                    <Input
                      label={t('editor.position')}
                      value={exp.position}
                      onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                    />
                    <Input
                      label={t('editor.startDate')}
                      value={exp.startDate}
                      onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                    />
                    <Input
                      label={t('editor.endDate')}
                      value={exp.endDate}
                      disabled={exp.current}
                      onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                    />
                  </div>
                  <textarea
                    placeholder={t('editor.description')}
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                    className="px-3 py-2 border rounded-md h-20 text-sm border-gray-300"
                  />
                </div>
              </SortableItem>
            ))}
          </SortableContext>
        </DndContext>
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">{t('common.skills')}</h2>
          <Button size="sm" onClick={addSkill}><Plus size={16} /> Ajouter</Button>
        </div>

        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEndSkills}>
          <SortableContext items={cvData.skills.map(s => s.id)} strategy={verticalListSortingStrategy}>
            <div className="grid grid-cols-1 gap-2">
              {cvData.skills.map((skill) => (
                <SortableItem key={skill.id} id={skill.id}>
                  <div className="p-2 flex gap-4 items-end">
                    <Input
                      label="Compétence"
                      value={skill.name}
                      onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                    />
                    <select
                      value={skill.level}
                      onChange={(e) => updateSkill(skill.id, { level: parseInt(e.target.value) })}
                      className="px-2 py-2 border border-gray-300 rounded-md bg-white mb-1"
                    >
                      {[1,2,3,4,5].map(lv => <option key={lv} value={lv}>{lv}/5</option>)}
                    </select>
                    <button onClick={() => removeSkill(skill.id)} className="mb-2 text-red-500">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </SortableItem>
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </section>
    </div>
  );
};
