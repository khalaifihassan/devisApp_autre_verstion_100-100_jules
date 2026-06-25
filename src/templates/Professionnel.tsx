import { useCVStore } from '../store/useCVStore';
import { TemplateWrapper } from './TemplateWrapper';
import { useTranslation } from 'react-i18next';

export const Professionnel = () => {
  const { cv } = useCVStore();
  const { t } = useTranslation();
  const { personalInfo, experiences, educations, skills, theme } = cv;

  return (
    <TemplateWrapper>
      <div className="p-12 space-y-8">
        {/* Header simple et centré */}
        <header className="text-center border-b-2 pb-8" style={{ borderColor: theme.primaryColor }}>
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
            {(personalInfo.firstName || '').toUpperCase()} {(personalInfo.lastName || '').toUpperCase()}
          </h1>
          <p className="text-xl mt-2 font-medium" style={{ color: theme.primaryColor }}>
            {personalInfo.jobTitle}
          </p>
          <div className="flex justify-center gap-4 mt-4 text-sm text-gray-600">
            <span>{personalInfo.email}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.address}</span>
          </div>
        </header>

        {personalInfo.summary && (
          <section>
            <p className="text-sm italic leading-relaxed text-center max-w-2xl mx-auto">
              "{personalInfo.summary}"
            </p>
          </section>
        )}

        <div className="grid grid-cols-3 gap-12 mt-10">
          <div className="col-span-2 space-y-8">
            <section>
              <h2 className="section-title">{t('experience')}</h2>
              <div className="space-y-6">
                {experiences.map((exp) => (
                  <div key={exp.id} className="relative pl-4 border-l-2 border-gray-100">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-gray-900">{exp.position}</h3>
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        {exp.startDate} - {exp.current ? 'Présent' : exp.endDate}
                      </span>
                    </div>
                    <p className="text-sm font-medium mb-2" style={{ color: theme.primaryColor }}>{exp.company}</p>
                    <p className="text-xs text-gray-600 whitespace-pre-wrap">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="section-title">{t('education')}</h2>
              <div className="space-y-4">
                {educations.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                    <p className="text-sm">{edu.school} | {edu.startDate} - {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="section-title">{t('skills')}</h2>
              <ul className="grid grid-cols-1 gap-2">
                {skills.map((skill) => (
                  <li key={skill.id} className="text-sm flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.primaryColor }} />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </TemplateWrapper>
  );
};
