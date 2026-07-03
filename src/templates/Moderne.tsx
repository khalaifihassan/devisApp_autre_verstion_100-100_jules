import React from 'react';
import { useTranslation } from 'react-i18next';
import { CVData } from '../types/cv';
import TemplateWrapper from './TemplateWrapper';

interface TemplateProps {
  cv: CVData;
}

const Moderne: React.FC<TemplateProps> = ({ cv }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = cv;

  return (
    <TemplateWrapper cv={cv}>
      <div className="flex h-full min-h-[297mm]">
        {/* Sidebar */}
        <div
          className="w-1/3 text-white p-8"
          style={{ backgroundColor: theme.primaryColor }}
        >
          <div className="mb-8 text-center">
            {personalInfo.photoUrl && (
              <img
                src={personalInfo.photoUrl}
                alt="Profile"
                className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-white object-cover"
              />
            )}
            <h1 className="text-2xl font-bold uppercase mb-1">
              {personalInfo.firstName} {personalInfo.lastName}
            </h1>
            <p className="text-sm opacity-90">{personalInfo.title}</p>
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-semibold border-b border-white/30 mb-4 pb-1 uppercase">
              {t('contact')}
            </h2>
            <div className="text-sm space-y-2">
              <p>{personalInfo.email}</p>
              <p>{personalInfo.phone}</p>
              <p>{personalInfo.address}</p>
              <p>{personalInfo.city}, {personalInfo.postalCode}</p>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold border-b border-white/30 mb-4 pb-1 uppercase">
              {t('skills')}
            </h2>
            <div className="space-y-3">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <p className="text-sm mb-1">{skill.name}</p>
                  <div className="w-full bg-white/30 h-1.5 rounded-full">
                    <div
                      className="bg-white h-full rounded-full"
                      style={{ width: `${(skill.level / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-2/3 p-10 bg-white">
          <div className="mb-8">
            <h2 className="section-title">{t('profile')}</h2>
            <p className="text-sm text-gray-700 leading-relaxed">
              {personalInfo.summary}
            </p>
          </div>

          <div className="mb-8">
            <h2 className="section-title">{t('experience')}</h2>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-gray-800">{exp.position}</h3>
                    <span className="text-xs text-gray-500 italic">
                      {exp.startDate} - {exp.current ? t('present') : exp.endDate}
                    </span>
                  </div>
                  <p className="text-sm font-medium mb-1" style={{ color: theme.primaryColor }}>
                    {exp.company} | {exp.location}
                  </p>
                  <p className="text-sm text-gray-600 whitespace-pre-line">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="section-title">{t('education')}</h2>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-gray-800">{edu.degree}</h3>
                    <span className="text-xs text-gray-500 italic">
                      {edu.startDate} - {edu.current ? t('present') : edu.endDate}
                    </span>
                  </div>
                  <p className="text-sm font-medium mb-1" style={{ color: theme.primaryColor }}>
                    {edu.school} | {edu.field}
                  </p>
                  <p className="text-sm text-gray-600">
                    {edu.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </TemplateWrapper>
  );
};

export default Moderne;
