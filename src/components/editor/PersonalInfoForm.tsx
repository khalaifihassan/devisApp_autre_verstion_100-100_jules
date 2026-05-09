import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import { Input } from '../ui/Input';

export const PersonalInfoForm: React.FC = () => {
  const { cv, updatePersonalInfo } = useCVStore();
  const info = cv.personalInfo;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    updatePersonalInfo({ [name]: value });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold mb-4">Informations Personnelles</h2>
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Prénom"
          name="firstName"
          value={info.firstName}
          onChange={handleChange}
        />
        <Input
          label="Nom"
          name="lastName"
          value={info.lastName}
          onChange={handleChange}
        />
      </div>
      <Input
        label="Email"
        name="email"
        type="email"
        value={info.email}
        onChange={handleChange}
      />
      <Input
        label="Téléphone"
        name="phone"
        value={info.phone}
        onChange={handleChange}
      />
      <Input
        label="Adresse"
        name="address"
        value={info.address}
        onChange={handleChange}
      />
      <Input
        label="Titre du poste"
        name="jobTitle"
        value={info.jobTitle}
        onChange={handleChange}
      />
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-slate-700">Résumé</label>
        <textarea
          name="summary"
          value={info.summary}
          onChange={handleChange}
          className="flex min-h-[100px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
};
