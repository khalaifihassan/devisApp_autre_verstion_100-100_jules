import React from 'react';
import { CVData } from '../../types/cv';
import TemplateWrapper from '../TemplateWrapper';
import { useTranslation } from 'react-i18next';

const Minimalist: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills } = data;

  return (
    <TemplateWrapper>
      <div className="p-16 flex flex-col gap-12 bg-white text-gray-800 h-full">
        <header className="text-center">
          <h1 className="text-3xl font-light tracking-widest uppercase mb-2">
            {personalInfo.firstName} <span className="font-bold">{personalInfo.lastName}</span>
          </h1>
          <p className="text-gray-500 tracking-widest text-sm">{personalInfo.jobTitle}</p>
          <div className="flex justify-center gap-4 text-[10px] uppercase tracking-tighter text-gray-400 mt-4">
            <span>{personalInfo.email}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.address}</span>
          </div>
        </header>

        <section>
          <p className="text-sm leading-relaxed text-center max-w-2xl mx-auto text-gray-600">
            {personalInfo.summary}
          </p>
        </section>

        <div className="grid grid-cols-1 gap-12">
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest border-b pb-2 mb-6 text-gray-400">{t('experience')}</h2>
            <div className="flex flex-col gap-8">
              {experiences.map(exp => (
                <div key={exp.id} className="grid grid-cols-4 gap-4">
                  <div className="col-span-1 text-[10px] font-bold text-gray-400 uppercase pt-1">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                  </div>
                  <div className="col-span-3">
                    <h3 className="text-sm font-bold uppercase">{exp.position}</h3>
                    <p className="text-xs font-medium text-gray-500 mb-2">{exp.company}, {exp.location}</p>
                    <p className="text-xs text-gray-600 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest border-b pb-2 mb-6 text-gray-400">{t('education')}</h2>
            <div className="flex flex-col gap-6">
              {education.map(edu => (
                <div key={edu.id} className="grid grid-cols-4 gap-4">
                   <div className="col-span-1 text-[10px] font-bold text-gray-400 uppercase pt-1">
                    {edu.startDate} - {edu.endDate}
                  </div>
                  <div className="col-span-3">
                    <h3 className="text-sm font-bold uppercase">{edu.degree}</h3>
                    <p className="text-xs text-gray-500">{edu.school}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest border-b pb-2 mb-6 text-gray-400">{t('skills')}</h2>
            <div className="flex flex-wrap gap-x-8 gap-y-2">
              {skills.map(skill => (
                <span key={skill.id} className="text-xs text-gray-600 uppercase tracking-wide">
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

export default Minimalist;
