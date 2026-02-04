import React from 'react';
import type { TemplateProps } from './TemplateProps';
import { useTranslation } from 'react-i18next';

const ProfessionalTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, educations, skills, theme } = data;

  return (
    <div className="p-12 bg-white min-h-[1123px] text-gray-800 font-serif">
      {/* Header */}
      <header className="border-b-2 pb-6 mb-8" style={{ borderColor: theme.primaryColor }}>
        <h1 className="text-4xl font-bold uppercase mb-2 tracking-tight">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        <p className="text-xl font-medium mb-4" style={{ color: theme.primaryColor }}>{personalInfo.jobTitle}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-600">
          <span>{personalInfo.email}</span>
          <span>{personalInfo.phone}</span>
          <span>{personalInfo.city}, {personalInfo.country}</span>
          {personalInfo.linkedin && <span>LinkedIn: {personalInfo.linkedin}</span>}
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-8">
          <section className="mb-8">
            <h2 className="text-lg font-bold uppercase border-b mb-4 pb-1" style={{ color: theme.primaryColor, borderColor: theme.primaryColor + '40' }}>{t('experience')}</h2>
            <div className="space-y-6">
              {experiences.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between font-bold">
                    <h3>{exp.position}</h3>
                    <span>{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <p className="italic mb-2">{exp.company}, {exp.location}</p>
                  <p className="text-sm leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold uppercase border-b mb-4 pb-1" style={{ color: theme.primaryColor, borderColor: theme.primaryColor + '40' }}>{t('education')}</h2>
            <div className="space-y-4">
              {educations.map(edu => (
                <div key={edu.id}>
                  <div className="flex justify-between font-bold">
                    <h3>{edu.degree}</h3>
                    <span>{edu.startDate} - {edu.endDate}</span>
                  </div>
                  <p className="italic">{edu.school}, {edu.field}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-4">
          <section className="mb-8">
            <h2 className="text-lg font-bold uppercase border-b mb-4 pb-1" style={{ color: theme.primaryColor, borderColor: theme.primaryColor + '40' }}>Résumé</h2>
            <p className="text-sm leading-relaxed italic">{personalInfo.summary}</p>
          </section>

          <section>
            <h2 className="text-lg font-bold uppercase border-b mb-4 pb-1" style={{ color: theme.primaryColor, borderColor: theme.primaryColor + '40' }}>{t('skills')}</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <span key={skill.id} className="bg-gray-100 px-2 py-1 text-xs rounded border border-gray-200">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalTemplate;
