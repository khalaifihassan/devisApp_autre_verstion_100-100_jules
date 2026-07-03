import React from 'react';
import { useTranslation } from 'react-i18next';
import { CVData } from '../types/cv';
import TemplateWrapper from './TemplateWrapper';

interface TemplateProps {
  cv: CVData;
}

const Minimaliste: React.FC<TemplateProps> = ({ cv }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = cv;

  return (
    <TemplateWrapper cv={cv}>
      <div className="p-16 bg-white min-h-[297mm] max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl tracking-widest uppercase font-light mb-2 text-gray-900">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <div className="flex justify-center items-center gap-4 text-[10px] uppercase tracking-widest text-gray-400">
            <span>{personalInfo.email}</span>
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            <span>{personalInfo.phone}</span>
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            <span>{personalInfo.city}</span>
          </div>
        </div>

        {/* Profile */}
        <div className="mb-12">
          <p className="text-sm text-center text-gray-600 leading-relaxed max-w-2xl mx-auto italic">
            "{personalInfo.summary}"
          </p>
        </div>

        {/* Experience */}
        <div className="mb-12">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-900 border-b pb-2 mb-6">
            {t('experience')}
          </h2>
          <div className="space-y-8">
            {experiences.map((exp) => (
              <div key={exp.id} className="grid grid-cols-4 gap-4">
                <div className="text-[10px] uppercase tracking-widest text-gray-400 pt-1">
                  {exp.startDate} — {exp.current ? t('present') : exp.endDate}
                </div>
                <div className="col-span-3">
                  <h3 className="text-sm font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wider">{exp.company}</p>
                  <p className="text-xs text-gray-600 leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-900 border-b pb-2 mb-6">
              {t('education')}
            </h2>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">
                    {edu.startDate} — {edu.endDate}
                  </div>
                  <h3 className="text-sm font-bold text-gray-900">{edu.degree}</h3>
                  <p className="text-xs text-gray-500">{edu.school}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-900 border-b pb-2 mb-6">
              {t('skills')}
            </h2>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {skills.map((skill) => (
                <span key={skill.id} className="text-xs text-gray-600">
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </TemplateWrapper>
  );
};

export default Minimaliste;
