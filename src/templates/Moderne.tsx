import React from 'react';
import { CVData } from '../types/cv';
import TemplateWrapper from './TemplateWrapper';
import { useTranslation } from 'react-i18next';

const Moderne: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = data;

  return (
    <TemplateWrapper>
      <div className="flex flex-col h-full min-h-[297mm]">
        {/* Header */}
        <header className="p-10 text-white" style={{ backgroundColor: theme.primaryColor }}>
          <h1 className="text-4xl font-bold uppercase tracking-wider">
            {(personalInfo.firstName || '').toUpperCase()} {(personalInfo.lastName || '').toUpperCase()}
          </h1>
          <p className="text-xl mt-2 opacity-90">{personalInfo.jobTitle}</p>

          <div className="flex flex-wrap gap-4 mt-6 text-sm">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.address && <span>{personalInfo.address}</span>}
          </div>
        </header>

        <div className="flex flex-1">
          {/* Main Content */}
          <main className="flex-[2] p-10 bg-white">
            <section className="mb-8">
              <h2 className="text-xl font-bold border-b-2 mb-4 pb-1 uppercase" style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}>
                {t('summary')}
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{personalInfo.summary}</p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold border-b-2 mb-4 pb-1 uppercase" style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}>
                {t('experience')}
              </h2>
              {experiences.map((exp) => (
                <div key={exp.id} className="mb-6">
                  <div className="flex justify-between font-bold text-gray-800">
                    <span>{exp.position}</span>
                    <span>{exp.startDate} - {exp.current ? t('current') : exp.endDate}</span>
                  </div>
                  <div className="text-gray-600 italic mb-2">{exp.company} | {exp.location}</div>
                  <p className="text-gray-700 whitespace-pre-wrap">{exp.description}</p>
                </div>
              ))}
            </section>

            <section>
              <h2 className="text-xl font-bold border-b-2 mb-4 pb-1 uppercase" style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}>
                {t('education')}
              </h2>
              {education.map((edu) => (
                <div key={edu.id} className="mb-4">
                  <div className="flex justify-between font-bold text-gray-800">
                    <span>{edu.degree} - {edu.field}</span>
                    <span>{edu.startDate} - {edu.endDate}</span>
                  </div>
                  <div className="text-gray-600">{edu.school}</div>
                </div>
              ))}
            </section>
          </main>

          {/* Sidebar */}
          <aside className="flex-1 p-10 bg-gray-50 border-l border-gray-100">
            <section className="mb-8">
              <h2 className="text-lg font-bold mb-4 uppercase" style={{ color: theme.primaryColor }}>
                {t('skills')}
              </h2>
              <div className="space-y-3">
                {skills.map((skill) => (
                  <div key={skill.id}>
                    <div className="text-sm font-medium mb-1">{skill.name}</div>
                    <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ backgroundColor: theme.primaryColor, width: `${(skill.level / 5) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </TemplateWrapper>
  );
};

export default Moderne;
