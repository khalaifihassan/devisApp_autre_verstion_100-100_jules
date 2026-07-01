import React from 'react';
import { useTranslation } from 'react-i18next';
import { useCVStore } from '../../store/useCVStore';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';

export const PersonalInfoForm: React.FC = () => {
  const { t } = useTranslation();
  const personalInfo = useCVStore((state) => state.cv.personalInfo);
  const updatePersonalInfo = useCVStore((state) => state.updatePersonalInfo);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    updatePersonalInfo({ [id]: value });
  };

  return (
    <Card title={t('personalInfo')} className="mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          id="firstName"
          label={t('firstName')}
          value={personalInfo.firstName}
          onChange={handleChange}
        />
        <Input
          id="lastName"
          label={t('lastName')}
          value={personalInfo.lastName}
          onChange={handleChange}
        />
        <Input
          id="jobTitle"
          label={t('jobTitle')}
          value={personalInfo.jobTitle}
          onChange={handleChange}
          className="md:col-span-2"
        />
        <Input
          id="email"
          label={t('email')}
          type="email"
          value={personalInfo.email}
          onChange={handleChange}
        />
        <Input
          id="phone"
          label={t('phone')}
          value={personalInfo.phone}
          onChange={handleChange}
        />
        <Input
          id="address"
          label={t('address')}
          value={personalInfo.address}
          onChange={handleChange}
          className="md:col-span-2"
        />
        <Input
          id="summary"
          label={t('summary')}
          value={personalInfo.summary}
          onChange={handleChange}
          multiline
          className="md:col-span-2"
        />
      </div>
    </Card>
  );
};
