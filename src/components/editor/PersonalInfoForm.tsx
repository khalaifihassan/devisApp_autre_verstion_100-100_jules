import React from 'react';
import { useCVStore } from '../../store/cvStore';
import Input from '../ui/Input';
import TextArea from '../ui/TextArea';
import { useTranslation } from 'react-i18next';

const PersonalInfoForm: React.FC = () => {
  const { t } = useTranslation();
  const { cvData, updatePersonalInfo } = useCVStore();
  const info = cvData.personalInfo;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    updatePersonalInfo({ [name]: value });
  };

  return (
    <div className="space-y-4 p-6 bg-white rounded-xl shadow-sm border border-slate-100">
      <h2 className="text-xl font-bold text-slate-800 mb-6">{t('personalInfo')}</h2>
      <div className="grid grid-cols-2 gap-4">
        <Input
          label={t('firstName')}
          name="firstName"
          value={info.firstName}
          onChange={handleChange}
        />
        <Input
          label={t('lastName')}
          name="lastName"
          value={info.lastName}
          onChange={handleChange}
        />
      </div>
      <Input
        label={t('jobTitle')}
        name="jobTitle"
        value={info.jobTitle}
        onChange={handleChange}
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          label={t('email')}
          name="email"
          type="email"
          value={info.email}
          onChange={handleChange}
        />
        <Input
          label={t('phone')}
          name="phone"
          value={info.phone}
          onChange={handleChange}
        />
      </div>
      <Input
        label={t('address')}
        name="address"
        value={info.address}
        onChange={handleChange}
      />
      <TextArea
        label={t('summary')}
        name="summary"
        value={info.summary}
        onChange={handleChange}
      />
    </div>
  );
};

export default PersonalInfoForm;
