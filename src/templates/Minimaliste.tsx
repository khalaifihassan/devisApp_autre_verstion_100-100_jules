import { useCVStore } from '../store/useCVStore';
import { TemplateWrapper } from './TemplateWrapper';
import { useTranslation } from 'react-i18next';

export const Minimaliste = () => {
  const { cv } = useCVStore();
  const { t } = useTranslation();
  const { personalInfo, experiences, educations, skills } = cv;

  return (
    <TemplateWrapper>
      <div className="p-16 space-y-12 max-w-[90%] mx-auto">
        <header>
          <h1 className="text-5xl font-light tracking-tighter text-gray-900 leading-none">
            {personalInfo.firstName} <br />
            <span className="font-bold">{personalInfo.lastName}</span>
          </h1>
          <p className="text-lg mt-4 text-gray-500 font-medium tracking-widest uppercase">
            {personalInfo.jobTitle}
          </p>
          <div className="mt-8 pt-8 border-t border-gray-100 flex gap-8 text-xs text-gray-400 uppercase tracking-widest">
            <span>{personalInfo.email}</span>
            <span>{personalInfo.phone}</span>
            <span>{personalInfo.address}</span>
          </div>
        </header>

        <section className="space-y-6">
          <h2 className="text-xs font-black uppercase tracking-widest text-gray-300">Bio</h2>
          <p className="text-sm text-gray-600 leading-relaxed max-w-xl">{personalInfo.summary}</p>
        </section>

        <div className="grid grid-cols-2 gap-16">
          <section className="space-y-8">
            <h2 className="text-xs font-black uppercase tracking-widest text-gray-300">{t('experience')}</h2>
            <div className="space-y-10">
              {experiences.map(exp => (
                <div key={exp.id} className="space-y-2">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                    {exp.startDate} — {exp.current ? 'Now' : exp.endDate}
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-xs text-gray-500">{exp.company}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-8">
            <h2 className="text-xs font-black uppercase tracking-widest text-gray-300">{t('education')}</h2>
            <div className="space-y-10">
              {educations.map(edu => (
                <div key={edu.id} className="space-y-2">
                  <span className="text-[10px] font-bold text-gray-400 uppercase">
                    {edu.startDate} — {edu.endDate}
                  </span>
                  <h3 className="text-sm font-bold text-gray-900">{edu.degree}</h3>
                  <p className="text-xs text-gray-500">{edu.school}</p>
                </div>
              ))}
            </div>

            <div className="pt-10">
              <h2 className="text-xs font-black uppercase tracking-widest text-gray-300 mb-6">{t('skills')}</h2>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {skills.map(skill => (
                  <span key={skill.id} className="text-xs text-gray-600 font-medium">{skill.name}</span>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </TemplateWrapper>
  );
};
