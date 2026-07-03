import React from 'react';
import { useTranslation } from 'react-i18next';
import { CVData } from '../types/cv';
import TemplateWrapper from './TemplateWrapper';

interface TemplateProps {
  cv: CVData;
}

const Etudiant: React.FC<TemplateProps> = ({ cv }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = cv;

  return (
    <TemplateWrapper cv={cv}>
      <div className="p-10 bg-white min-h-[297mm]">
        {/* Header - Simple & Effective */}
        <div className="flex justify-between items-start border-b-2 pb-8 mb-8" style={{ borderColor: theme.primaryColor }}>
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-1">
              {personalInfo.firstName} {personalInfo.lastName}
            </h1>
            <p className="text-xl font-medium text-gray-500">{personalInfo.title}</p>
          </div>
          <div className="text-right text-sm text-gray-600">
            <p>{personalInfo.email}</p>
            <p>{personalInfo.phone}</p>
            <p>{personalInfo.city}</p>
            {personalInfo.website && <p className="text-blue-500">{personalInfo.website}</p>}
          </div>
        </div>

        {/* Focus on Education first for Students */}
        <section className="mb-10">
          <h2 className="text-lg font-bold text-white px-4 py-1 mb-6 inline-block rounded-r-full" style={{ backgroundColor: theme.primaryColor }}>
            {t('education')}
          </h2>
          <div className="space-y-6">
            {education.map((edu) => (
              <div key={edu.id} className="flex gap-6">
                <div className="w-32 flex-shrink-0 text-sm font-bold text-gray-400">
                  {edu.startDate} - {edu.endDate}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{edu.degree}</h3>
                  <p className="font-bold" style={{ color: theme.primaryColor }}>{edu.school}</p>
                  <p className="text-sm text-gray-600 mt-2">{edu.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-lg font-bold text-white px-4 py-1 mb-6 inline-block rounded-r-full" style={{ backgroundColor: theme.primaryColor }}>
            {t('experience')}
          </h2>
          <div className="space-y-8">
            {experiences.map((exp) => (
              <div key={exp.id} className="flex gap-6">
                <div className="w-32 flex-shrink-0 text-sm font-bold text-gray-400">
                  {exp.startDate} - {exp.current ? t('present') : exp.endDate}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{exp.position}</h3>
                  <p className="font-bold" style={{ color: theme.primaryColor }}>{exp.company}</p>
                  <p className="text-sm text-gray-600 mt-2 leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-10">
          <section>
            <h2 className="text-lg font-bold text-white px-4 py-1 mb-6 inline-block rounded-r-full" style={{ backgroundColor: theme.primaryColor }}>
              {t('skills')}
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill) => (
                <div key={skill.id} className="flex flex-col">
                  <span className="text-sm font-bold text-gray-700">{skill.name}</span>
                  <div className="flex gap-1 mt-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className={`w-2 h-2 rounded-full ${i <= skill.level ? '' : 'bg-gray-200'}`}
                        style={{ backgroundColor: i <= skill.level ? theme.primaryColor : undefined }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white px-4 py-1 mb-6 inline-block rounded-r-full" style={{ backgroundColor: theme.primaryColor }}>
              {t('profile')}
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              {personalInfo.summary}
            </p>
          </section>
        </div>
      </div>
    </TemplateWrapper>
  );
};

export default Etudiant;
