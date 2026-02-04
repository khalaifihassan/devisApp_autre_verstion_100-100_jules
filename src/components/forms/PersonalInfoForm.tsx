import React from 'react';
import { useForm } from 'react-hook-form';
import type { PersonalInfo } from '../../types/cv';
import { useCVStore } from '../../store/useCVStore';
import { useTranslation } from 'react-i18next';

const PersonalInfoForm: React.FC = () => {
  const { t } = useTranslation();
  const { cvData, setPersonalInfo } = useCVStore();
  const { register, handleSubmit } = useForm<PersonalInfo>({
    defaultValues: cvData.personalInfo,
  });

  const onSubmit = (data: PersonalInfo) => {
    setPersonalInfo(data);
  };

  return (
    <form onChange={handleSubmit(onSubmit)} className="space-y-4 p-4 bg-white rounded-lg shadow-sm">
      <h2 className="text-xl font-bold mb-4">{t('personal_info')}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">{t('first_name')}</label>
          <input
            {...register('firstName')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">{t('last_name')}</label>
          <input
            {...register('lastName')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            {...register('email')}
            type="email"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Téléphone</label>
          <input
            {...register('phone')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">{t('job_title')}</label>
          <input
            {...register('jobTitle')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
            placeholder="ex: Développeur Fullstack"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Résumé professionnel</label>
          <textarea
            {...register('summary')}
            rows={4}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
          />
        </div>
      </div>
    </form>
  );
};

export default PersonalInfoForm;
