import React from 'react';
import { useTranslation } from 'react-i18next';
import { CVData } from '../types/cv';
import TemplateWrapper from './TemplateWrapper';

interface TemplateProps {
  cv: CVData;
}

const Professionnel: React.FC<TemplateProps> = ({ cv }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = cv;

  return (
    <TemplateWrapper cv={cv}>
      <div className="p-12 bg-white min-h-[297mm]">
        {/* Header */}
        <div className="border-b-4 mb-8 pb-6" style={{ borderColor: theme.primaryColor }}>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {(personalInfo.firstName || '').toUpperCase()} {(personalInfo.lastName || '').toUpperCase()}
          </h1>
          <p className="text-xl font-medium mb-4" style={{ color: theme.primaryColor }}>
            {personalInfo.title}
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-600">
            <span>{personalInfo.email}</span>
            <span>{personalInfo.phone}</span>
            <span>{personalInfo.city}, {personalInfo.postalCode}</span>
            {personalInfo.website && <span>{personalInfo.website}</span>}
          </div>
        </div>

        {/* Profile */}
        <div className="mb-8">
          <h2 className="section-title">{t('profile')}</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            {personalInfo.summary}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-10">
          {/* Main Column */}
          <div className="col-span-2 space-y-8">
            <div>
              <h2 className="section-title">{t('experience')}</h2>
              <div className="space-y-6">
                {experiences.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-gray-900">{exp.position}</h3>
                      <span className="text-xs font-bold text-gray-500">
                        {exp.startDate} — {exp.current ? t('present') : exp.endDate}
                      </span>
                    </div>
                    <p className="text-sm font-semibold mb-2" style={{ color: theme.primaryColor }}>
                      {exp.company}, {exp.location}
                    </p>
                    <p className="text-sm text-gray-700 whitespace-pre-line leading-snug">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="section-title">{t('education')}</h2>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                      <span className="text-xs font-bold text-gray-500">
                        {edu.startDate} — {edu.current ? t('present') : edu.endDate}
                      </span>
                    </div>
                    <p className="text-sm font-semibold" style={{ color: theme.primaryColor }}>
                      {edu.school}
                    </p>
                    <p className="text-sm text-gray-600 italic">
                      {edu.field}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side Column */}
          <div className="space-y-8">
            <div>
              <h2 className="section-title">{t('skills')}</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="px-2 py-1 text-xs border rounded-sm font-medium"
                    style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

            {personalInfo.photoUrl && (
              <div className="pt-4">
                <img
                  src={personalInfo.photoUrl}
                  alt="Profile"
                  className="w-full h-auto rounded shadow-sm grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </TemplateWrapper>
  );
};

export default Professionnel;
