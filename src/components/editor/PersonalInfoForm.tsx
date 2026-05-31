import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import { Input } from '../ui/Input';

export const PersonalInfoForm: React.FC = () => {
  const personalInfo = useCVStore((state) => state.cv.personalInfo);
  const updatePersonalInfo = useCVStore((state) => state.updatePersonalInfo);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    updatePersonalInfo({ [name]: value });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Input label="Prénom" name="firstName" value={personalInfo.firstName} onChange={handleChange} />
        <Input label="Nom" name="lastName" value={personalInfo.lastName} onChange={handleChange} />
      </div>
      <Input label="Titre du profil" name="title" value={personalInfo.title} onChange={handleChange} placeholder="ex: Développeur Fullstack" />
      <div className="grid grid-cols-2 gap-4">
        <Input label="Email" name="email" type="email" value={personalInfo.email} onChange={handleChange} />
        <Input label="Téléphone" name="phone" value={personalInfo.phone} onChange={handleChange} />
      </div>
      <Input label="Adresse" name="address" value={personalInfo.address} onChange={handleChange} />
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Résumé professionnel</label>
        <textarea
          name="summary"
          value={personalInfo.summary}
          onChange={handleChange}
          rows={4}
          className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
};
