import { useCVStore } from '../../store/useCVStore';
import { Input } from '../ui/Input';
import { useTranslation } from 'react-i18next';

export const PersonalInfoForm = () => {
  const { t } = useTranslation();
  const { cv, updatePersonalInfo } = useCVStore();
  const info = cv.personalInfo;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    updatePersonalInfo({ [name]: value });
  };

  return (
    <div className="space-y-4 p-6 bg-white rounded-lg shadow-sm border border-gray-100">
      <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">
        {t('sections.personalInfo')}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          label="Poste recherché"
          name="jobTitle"
          value={info.jobTitle}
          onChange={handleChange}
          className="md:col-span-2"
        />
        <div className="md:col-span-2 flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Résumé professionnel</label>
          <textarea
            name="summary"
            rows={4}
            value={info.summary}
            onChange={handleChange}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
      </div>
    </div>
  );
};
