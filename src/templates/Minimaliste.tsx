import React from 'react';
import type { CVData } from '../types/cv';
import { useTranslation } from 'react-i18next';

const Minimaliste: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, educations, skills } = data;

  return (
    <div className="p-16 max-w-3xl mx-auto h-full flex flex-col gap-12 bg-white text-gray-900">
      <header className="text-center">
        <h1 className="text-5xl font-light tracking-widest uppercase mb-2">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        <p className="text-lg tracking-widest text-gray-500 uppercase">{personalInfo.title}</p>
        <div className="mt-6 flex justify-center gap-6 text-xs text-gray-400 uppercase tracking-widest">
          <span>{personalInfo.email}</span>
          <span>|</span>
          <span>{personalInfo.phone}</span>
          <span>|</span>
          <span>{personalInfo.address}</span>
        </div>
      </header>

      <section>
        <p className="text-sm leading-relaxed text-center italic text-gray-600 px-10">
          {personalInfo.summary}
        </p>
      </section>

      <section>
        <h2 className="text-xs font-bold uppercase tracking-[0.3em] border-b mb-6 pb-2 text-gray-400 text-center">
          {t('experience')}
        </h2>
        <div className="flex flex-col gap-8">
          {experiences.map((exp) => (
            <div key={exp.id} className="grid grid-cols-4 gap-4">
              <div className="col-span-1 text-right pt-1">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                  {exp.startDate} - {exp.endDate || 'Present'}
                </span>
              </div>
              <div className="col-span-3">
                <h3 className="text-sm font-bold uppercase tracking-wider">{exp.position}</h3>
                <p className="text-xs font-medium text-gray-500 mb-2">{exp.company}, {exp.location}</p>
                <p className="text-xs text-gray-600 leading-relaxed whitespace-pre-wrap">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-2 gap-12">
        <section>
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] border-b mb-6 pb-2 text-gray-400">
            {t('education')}
          </h2>
          <div className="flex flex-col gap-4">
            {educations.map((edu) => (
              <div key={edu.id}>
                <h3 className="text-xs font-bold uppercase tracking-wider">{edu.degree}</h3>
                <p className="text-[10px] text-gray-500">{edu.school} • {edu.startDate} - {edu.endDate || 'Present'}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] border-b mb-6 pb-2 text-gray-400">
            {t('skills')}
          </h2>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {skills.map((skill) => (
              <span key={skill.id} className="text-xs font-medium text-gray-600 uppercase tracking-wider">
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Minimaliste;
