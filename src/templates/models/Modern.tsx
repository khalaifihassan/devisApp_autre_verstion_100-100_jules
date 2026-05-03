import React from 'react';
import { CVData } from '../../types/cv';
import TemplateWrapper from '../TemplateWrapper';
import { useTranslation } from 'react-i18next';

interface TemplateProps {
  data: CVData;
}

const Modern: React.FC<TemplateProps> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = data;

  return (
    <TemplateWrapper>
      <div className="flex h-full">
        {/* Sidebar */}
        <div
          className="w-1/3 text-white p-8 flex flex-col gap-6"
          style={{ backgroundColor: theme.primaryColor }}
        >
          <div className="flex flex-col items-center text-center">
            {personalInfo.photoUrl && (
              <img src={personalInfo.photoUrl} alt="Profile" className="w-32 h-32 rounded-full mb-4 object-cover border-4 border-white/20" />
            )}
            <h1 className="text-2xl font-bold uppercase tracking-wider">{personalInfo.firstName} {personalInfo.lastName}</h1>
            <p className="text-sm opacity-90 mt-2">{personalInfo.jobTitle}</p>
          </div>

          <div className="flex flex-col gap-4 mt-8">
            <h2 className="text-lg font-semibold border-b border-white/20 pb-1 uppercase">{t('contact')}</h2>
            <div className="text-sm flex flex-col gap-2">
              <p>{personalInfo.email}</p>
              <p>{personalInfo.phone}</p>
              <p>{personalInfo.address}</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold border-b border-white/20 pb-1 uppercase">{t('skills')}</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <span key={skill.id} className="bg-white/20 px-2 py-1 rounded text-xs">
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-2/3 p-8 flex flex-col gap-8 bg-white text-gray-800">
          <section>
            <h2 className="text-xl font-bold uppercase tracking-tight mb-3" style={{ color: theme.primaryColor }}>{t('summary')}</h2>
            <p className="text-sm leading-relaxed text-gray-600">{personalInfo.summary}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-tight mb-4" style={{ color: theme.primaryColor }}>{t('experience')}</h2>
            <div className="flex flex-col gap-6">
              {experiences.map(exp => (
                <div key={exp.id} className="flex flex-col gap-1">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-gray-900">{exp.position}</h3>
                    <span className="text-xs font-medium text-gray-500">{exp.startDate} - {exp.current ? 'Présent' : exp.endDate}</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-700">{exp.company}, {exp.location}</p>
                  <p className="text-xs text-gray-600 mt-1">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-tight mb-4" style={{ color: theme.primaryColor }}>{t('education')}</h2>
            <div className="flex flex-col gap-4">
              {education.map(edu => (
                <div key={edu.id} className="flex flex-col gap-1">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                    <span className="text-xs font-medium text-gray-500">{edu.startDate} - {edu.endDate}</span>
                  </div>
                  <p className="text-sm text-gray-700">{edu.school}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </TemplateWrapper>
  );
};

export default Modern;
