import { useCVStore } from '../store/useCVStore';
import { TemplateWrapper } from './TemplateWrapper';
import { useTranslation } from 'react-i18next';

export const Classique = () => {
  const { cv } = useCVStore();
  const { t } = useTranslation();
  const { personalInfo, experiences, educations, skills } = cv;

  return (
    <TemplateWrapper>
      <div className="p-16 space-y-8 font-serif text-gray-900">
        <header className="text-center border-b border-gray-900 pb-6">
          <h1 className="text-3xl font-bold tracking-widest uppercase mb-2">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <div className="text-sm space-x-4">
            <span>{personalInfo.address}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.email}</span>
          </div>
        </header>

        {personalInfo.summary && (
          <section>
            <h2 className="text-sm font-bold uppercase border-b border-gray-300 mb-3 tracking-widest">Résumé</h2>
            <p className="text-sm leading-relaxed">{personalInfo.summary}</p>
          </section>
        )}

        <section>
          <h2 className="text-sm font-bold uppercase border-b border-gray-300 mb-4 tracking-widest">{t('experience')}</h2>
          <div className="space-y-6">
            {experiences.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between font-bold text-sm">
                  <span>{exp.company}</span>
                  <span>{exp.startDate} - {exp.endDate}</span>
                </div>
                <div className="italic text-sm mb-2">{exp.position}</div>
                <p className="text-xs leading-relaxed text-gray-700 whitespace-pre-wrap">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-bold uppercase border-b border-gray-300 mb-4 tracking-widest">{t('education')}</h2>
          <div className="space-y-4">
            {educations.map(edu => (
              <div key={edu.id} className="flex justify-between text-sm">
                <div>
                  <span className="font-bold">{edu.school}</span>, {edu.degree}
                </div>
                <span>{edu.endDate}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-bold uppercase border-b border-gray-300 mb-3 tracking-widest">{t('skills')}</h2>
          <p className="text-sm">
            {skills.map((s, i) => (
              <span key={s.id}>
                {s.name}{i < skills.length - 1 ? ', ' : ''}
              </span>
            ))}
          </p>
        </section>
      </div>
    </TemplateWrapper>
  );
};
