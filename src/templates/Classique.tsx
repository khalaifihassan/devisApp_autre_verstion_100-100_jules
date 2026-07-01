import React from 'react';
import { CVData } from '../types/cv';
import TemplateWrapper from './TemplateWrapper';
import { useTranslation } from 'react-i18next';

const Classique: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = data;

  return (
    <TemplateWrapper>
      <div className="p-16 text-gray-900 font-serif leading-normal">
        <header className="border-b-2 border-gray-900 mb-8 pb-4 text-center">
          <h1 className="text-3xl font-bold uppercase mb-2 tracking-widest">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <div className="flex justify-center flex-wrap gap-x-4 text-sm">
            <span className="font-bold">{personalInfo.address}</span>
            <span>|</span>
            <span>{personalInfo.phone}</span>
            <span>|</span>
            <span className="italic">{personalInfo.email}</span>
          </div>
        </header>

        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] border-b border-gray-300 mb-4 pb-1">
            {t('summary')}
          </h2>
          <p className="text-sm italic">{personalInfo.summary}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] border-b border-gray-300 mb-4 pb-1">
            {t('experience')}
          </h2>
          <div className="space-y-6">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between font-bold text-sm">
                  <span>{exp.company}, {exp.location}</span>
                  <span>{exp.startDate} – {exp.current ? t('current') : exp.endDate}</span>
                </div>
                <div className="italic text-sm mb-2">{exp.position}</div>
                <p className="text-sm whitespace-pre-wrap">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] border-b border-gray-300 mb-4 pb-1">
            {t('education')}
          </h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-sm">{edu.school}</span>, <span className="italic text-sm">{edu.degree}</span>
                </div>
                <span className="text-sm">{edu.endDate}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] border-b border-gray-300 mb-4 pb-1">
            {t('skills')}
          </h2>
          <p className="text-sm">
            <span className="font-bold">{t('skills')}: </span>
            {skills.map(s => s.name).join(', ')}
          </p>
        </section>
      </div>
    </TemplateWrapper>
  );
};

export default Classique;
