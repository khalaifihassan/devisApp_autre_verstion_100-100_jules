import { useCVStore } from '../../store/useCVStore';
import { Input } from '../ui/Input';
import { useTranslation } from 'react-i18next';

// Note: J'ai remarqué une petite erreur dans mon plan de dossier,
// je vais utiliser src/components/forms/ pour les formulaires.

export const PersonalInfoForm = () => {
  const { cv, updatePersonalInfo } = useCVStore();
  const { t } = useTranslation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    updatePersonalInfo({ [name]: value });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-900">{t('personalInfo')}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label={t('firstName')}
          name="firstName"
          value={cv.personalInfo.firstName}
          onChange={handleChange}
        />
        <Input
          label={t('lastName')}
          name="lastName"
          value={cv.personalInfo.lastName}
          onChange={handleChange}
        />
        <Input
          label={t('email')}
          name="email"
          type="email"
          value={cv.personalInfo.email}
          onChange={handleChange}
        />
        <Input
          label={t('phone')}
          name="phone"
          value={cv.personalInfo.phone}
          onChange={handleChange}
        />
        <div className="md:col-span-2">
          <Input
            label={t('jobTitle')}
            name="jobTitle"
            value={cv.personalInfo.jobTitle}
            onChange={handleChange}
          />
        </div>
        <div className="md:col-span-2">
          <Input
            label={t('address')}
            name="address"
            value={cv.personalInfo.address}
            onChange={handleChange}
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('summary')}</label>
          <textarea
            name="summary"
            rows={4}
            className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            value={cv.personalInfo.summary}
            onChange={handleChange}
          />
        </div>
      </div>
    </div>
  );
};
