import React from 'react';
import { CVData } from '../types/cv';
import TemplateWrapper from './TemplateWrapper';
import { useTranslation } from 'react-i18next';

const Minimaliste: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = data;

  return (
    <TemplateWrapper>
      <div className="p-16 max-w-4xl mx-auto font-light text-gray-800">
        <header className="mb-12">
          <h1 className="text-5xl font-extralight mb-2 tracking-tighter" style={{ color: theme.primaryColor }}>
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <p className="text-xl text-gray-500 uppercase tracking-widest mb-6">{personalInfo.jobTitle}</p>
          <div className="h-px w-20 bg-gray-300 mb-6"></div>
          <p className="text-sm space-x-4">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.address && <span>{personalInfo.address}</span>}
          </p>
        </header>

        <section className="mb-12">
          <p className="leading-loose text-lg">{personalInfo.summary}</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">{t('experience')}</h2>
          <div className="space-y-10">
            {experiences.map((exp) => (
              <div key={exp.id} className="relative pl-8 border-l border-gray-100">
                <div className="absolute w-2 h-2 bg-gray-200 rounded-full -left-[4.5px] top-2"></div>
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-medium text-lg">{exp.position} @ {exp.company}</h3>
                  <span className="text-xs uppercase tracking-tighter text-gray-400">
                    {exp.startDate} — {exp.current ? t('current') : exp.endDate}
                  </span>
                </div>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-12">
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">{t('education')}</h2>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="font-medium">{edu.school}</h3>
                  <p className="text-sm text-gray-500">{edu.degree}</p>
                  <p className="text-xs text-gray-400 mt-1">{edu.startDate} - {edu.endDate}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">{t('skills')}</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill.id} className="px-3 py-1 bg-gray-50 text-xs rounded-full border border-gray-100">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </TemplateWrapper>
  );
};

export default Minimaliste;
