import React, { useEffect } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { Input } from '../common/UI';
import { useForm } from 'react-hook-form';
import { PersonalInfo } from '../../types/cv';

const PersonalInfoForm: React.FC = () => {
  const { cvData, updatePersonalInfo } = useCVStore();
  const { personalInfo } = cvData;

  const { register, watch, setValue } = useForm<PersonalInfo>({
    defaultValues: personalInfo
  });

  // Synchroniser le store quand le formulaire change
  useEffect(() => {
    const subscription = watch((value) => {
      updatePersonalInfo(value as PersonalInfo);
    });
    return () => subscription.unsubscribe();
  }, [watch, updatePersonalInfo]);

  return (
    <div className="flex flex-col gap-6 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold text-gray-800 border-b pb-4">Informations Personnelles</h2>
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Prénom"
          {...register('firstName')}
        />
        <Input
          label="Nom"
          {...register('lastName')}
        />
        <Input
          label="Poste recherché"
          className="col-span-2 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none border-gray-300"
          {...register('jobTitle')}
        />
        <Input
          label="Email"
          type="email"
          {...register('email')}
        />
        <Input
          label="Téléphone"
          {...register('phone')}
        />
        <Input
          label="Adresse"
          className="col-span-2 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none border-gray-300"
          {...register('address')}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold text-gray-700">Résumé professionnel</label>
        <textarea
          {...register('summary')}
          rows={4}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
          placeholder="Décrivez brièvement votre parcours et vos objectifs..."
        />
      </div>
    </div>
  );
};

export default PersonalInfoForm;
