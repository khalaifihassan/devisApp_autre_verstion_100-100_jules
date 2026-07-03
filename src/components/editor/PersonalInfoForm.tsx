import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useCVStore } from '../../store/useCVStore';
import Input from './Input';
import { PersonalInfo } from '../../types/cv';

const PersonalInfoForm: React.FC = () => {
  const { t } = useTranslation();
  const personalInfo = useCVStore((state) => state.cv.personalInfo);
  const updatePersonalInfo = useCVStore((state) => state.updatePersonalInfo);

  const { register, watch, setValue } = useForm<PersonalInfo>({
    defaultValues: personalInfo
  });

  // Synchroniser le store avec le formulaire en temps réel
  const watchedValues = watch();

  useEffect(() => {
    updatePersonalInfo(watchedValues);
  }, [watchedValues, updatePersonalInfo]);

  // Synchroniser le formulaire si le store change (ex: chargement d'un CV)
  useEffect(() => {
    Object.keys(personalInfo).forEach((key) => {
      setValue(key as keyof PersonalInfo, personalInfo[key as keyof PersonalInfo]);
    });
  }, [personalInfo, setValue]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
        {t('personal_info')}
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <Input
          label={t('first_name')}
          {...register('firstName')}
        />
        <Input
          label={t('last_name')}
          {...register('lastName')}
        />
        <Input
          label={t('email')}
          type="email"
          {...register('email')}
        />
        <Input
          label={t('phone')}
          {...register('phone')}
        />
        <div className="col-span-2">
          <Input
            label={t('job_title')}
            placeholder="ex: Développeur Fullstack"
            {...register('title')}
          />
        </div>
        <div className="col-span-2">
          <Input
            label={t('address')}
            {...register('address')}
          />
        </div>
        <Input
          label={t('city')}
          {...register('city')}
        />
        <Input
          label={t('postal_code')}
          {...register('postalCode')}
        />
        <div className="col-span-2">
          <Input
            label={t('summary')}
            textarea
            {...register('summary')}
          />
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoForm;
