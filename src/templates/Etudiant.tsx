import { useCVStore } from '../store/useCVStore';
import { TemplateWrapper } from './TemplateWrapper';
import { useTranslation } from 'react-i18next';

export const Etudiant = () => {
  const { cv } = useCVStore();
  const { t } = useTranslation();
  const { personalInfo, experiences, educations, skills, theme } = cv;

  return (
    <TemplateWrapper>
      <div className="p-10">
        <header className="flex justify-between items-end border-b-4 pb-6 mb-8" style={{ borderColor: theme.primaryColor }}>
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900">
              {personalInfo.firstName} {personalInfo.lastName}
            </h1>
            <p className="text-xl font-semibold mt-1" style={{ color: theme.primaryColor }}>
              {personalInfo.jobTitle}
            </p>
          </div>
          <div className="text-right text-xs text-gray-500 space-y-1">
            <p>{personalInfo.email}</p>
            <p>{personalInfo.phone}</p>
            <p>{personalInfo.address}</p>
          </div>
        </header>

        <div className="grid grid-cols-3 gap-10">
          <div className="col-span-2 space-y-8">
            <section>
              <h2 className="text-sm font-bold bg-gray-100 p-2 mb-4 rounded uppercase tracking-wider">{t('education')}</h2>
              <div className="space-y-6">
                {educations.map(edu => (
                  <div key={edu.id} className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:rounded-full" style={{ '--tw-before-bg': theme.primaryColor } as any}>
                    <div className="flex justify-between">
                      <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                      <span className="text-xs font-medium text-gray-400">{edu.startDate} - {edu.endDate}</span>
                    </div>
                    <p className="text-sm font-medium text-gray-700">{edu.school}</p>
                    <p className="text-xs text-gray-500 mt-2">{edu.description}</p>
                    <style>{`.relative::before { background-color: ${theme.primaryColor}; }`}</style>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-sm font-bold bg-gray-100 p-2 mb-4 rounded uppercase tracking-wider">{t('experience')}</h2>
              <div className="space-y-6">
                {experiences.map(exp => (
                  <div key={exp.id}>
                    <div className="flex justify-between">
                      <h3 className="font-bold text-gray-900">{exp.position}</h3>
                      <span className="text-xs font-medium text-gray-400">{exp.startDate} - {exp.endDate}</span>
                    </div>
                    <p className="text-sm text-gray-700">{exp.company}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-sm font-bold bg-gray-100 p-2 mb-4 rounded uppercase tracking-wider">{t('skills')}</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map(s => (
                  <span key={s.id} className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-medium">
                    {s.name}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-sm font-bold bg-gray-100 p-2 mb-4 rounded uppercase tracking-wider">À propos</h2>
              <p className="text-xs text-gray-600 leading-relaxed italic">
                {personalInfo.summary}
              </p>
            </section>
          </div>
        </div>
      </div>
    </TemplateWrapper>
  );
};
