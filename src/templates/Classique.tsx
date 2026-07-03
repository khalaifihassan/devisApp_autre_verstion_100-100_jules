import React from 'react';
import { useTranslation } from 'react-i18next';
import { CVData } from '../types/cv';
import TemplateWrapper from './TemplateWrapper';

interface TemplateProps {
  cv: CVData;
}

const Classique: React.FC<TemplateProps> = ({ cv }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills } = cv;

  return (
    <TemplateWrapper cv={cv}>
      <div className="p-16 bg-white min-h-[297mm] text-gray-900 leading-normal">
        {/* Header - Traditional Center */}
        <header className="text-center mb-10 border-b pb-8">
          <h1 className="text-3xl font-serif font-bold mb-2">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <div className="text-sm space-x-2">
            <span>{personalInfo.address}, {personalInfo.city}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.email}</span>
          </div>
        </header>

        {/* Profile */}
        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b mb-3 pb-1">{t('profile')}</h2>
          <p className="text-sm text-justify">
            {personalInfo.summary}
          </p>
        </section>

        {/* Experience */}
        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b mb-4 pb-1">{t('experience')}</h2>
          <div className="space-y-6">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between font-bold text-sm">
                  <h3>{exp.position.toUpperCase()}</h3>
                  <span>{exp.startDate} – {exp.current ? t('present') : exp.endDate}</span>
                </div>
                <div className="flex justify-between italic text-sm mb-2">
                  <span>{exp.company}, {exp.location}</span>
                </div>
                <p className="text-sm whitespace-pre-line text-gray-700">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b mb-4 pb-1">{t('education')}</h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between font-bold text-sm">
                  <h3>{edu.school.toUpperCase()}</h3>
                  <span>{edu.startDate} – {edu.endDate}</span>
                </div>
                <div className="text-sm">
                  {edu.degree}, {edu.field}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <h2 className="text-sm font-bold uppercase tracking-widest border-b mb-3 pb-1">{t('skills')}</h2>
          <p className="text-sm">
            <span className="font-bold">{t('technical_skills')}:</span> {skills.map(s => s.name).join(', ')}
          </p>
        </section>
      </div>
    </TemplateWrapper>
  );
};

export default Classique;
