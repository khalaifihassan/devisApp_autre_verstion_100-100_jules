import { useCVStore } from '../store/useCVStore';
import { TemplateWrapper } from './TemplateWrapper';
import { useTranslation } from 'react-i18next';

export const Creatif = () => {
  const { cv } = useCVStore();
  const { t } = useTranslation();
  const { personalInfo, experiences, educations, skills, theme } = cv;

  return (
    <TemplateWrapper>
      <div className="flex h-full">
        {/* Left Strip */}
        <div className="w-1/3 p-8 text-white flex flex-col" style={{ backgroundColor: theme.primaryColor }}>
          <div className="mb-12">
            <h1 className="text-3xl font-black leading-none break-words">
              {(personalInfo.firstName || '').toUpperCase()}<br/>
              {(personalInfo.lastName || '').toUpperCase()}
            </h1>
            <p className="mt-4 text-sm font-medium border-t border-white/30 pt-4 opacity-90">
              {personalInfo.jobTitle}
            </p>
          </div>

          <div className="space-y-6 text-xs">
            <section>
              <h2 className="font-bold uppercase tracking-widest mb-3 opacity-70">Contact</h2>
              <p className="mb-1">{personalInfo.email}</p>
              <p className="mb-1">{personalInfo.phone}</p>
              <p>{personalInfo.address}</p>
            </section>

            <section>
              <h2 className="font-bold uppercase tracking-widest mb-4 opacity-70">{t('skills')}</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map(s => (
                  <span key={s.id} className="px-2 py-1 bg-white/20 rounded text-[10px] font-bold">
                    {s.name}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex-1 p-12 bg-white">
          <section className="mb-10">
            <h2 className="text-lg font-black uppercase mb-4" style={{ color: theme.primaryColor }}>Bio</h2>
            <p className="text-sm leading-relaxed text-gray-600">{personalInfo.summary}</p>
          </section>

          <section className="mb-10">
            <h2 className="text-lg font-black uppercase mb-6" style={{ color: theme.primaryColor }}>{t('experience')}</h2>
            <div className="space-y-8">
              {experiences.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-bold text-gray-900">{exp.position}</h3>
                    <span className="text-[10px] font-bold text-gray-400">{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <p className="text-xs font-bold mb-2 opacity-60 italic">{exp.company}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-black uppercase mb-6" style={{ color: theme.primaryColor }}>{t('education')}</h2>
            <div className="space-y-6">
              {educations.map(edu => (
                <div key={edu.id}>
                  <h3 className="font-bold text-gray-900 text-sm">{edu.degree}</h3>
                  <p className="text-xs text-gray-500">{edu.school} | {edu.endDate}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </TemplateWrapper>
  );
};
