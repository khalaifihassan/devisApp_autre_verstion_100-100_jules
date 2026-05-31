import React from 'react';
import type { CVData } from '../types/cv';
import { useTranslation } from 'react-i18next';

const Moderne: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, educations, skills, theme } = data;

  return (
    <div className="flex flex-col h-full">
      <header className="p-10 text-white" style={{ backgroundColor: theme.primaryColor }}>
        <h1 className="text-4xl font-bold">{(personalInfo.firstName || '').toUpperCase()} {personalInfo.lastName}</h1>
        <p className="text-xl mt-2 opacity-90">{personalInfo.title}</p>
        <div className="flex gap-4 mt-4 text-sm opacity-80">
          <span>{personalInfo.email}</span>
          <span>{personalInfo.phone}</span>
          <span>{personalInfo.address}</span>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-1/3 p-8 bg-gray-50 border-r border-gray-200">
          <section className="mb-8">
            <h2 className="text-lg font-bold mb-4 border-b pb-2 uppercase tracking-wider" style={{ color: theme.primaryColor }}>
              {t('skills')}
            </h2>
            <div className="flex flex-col gap-3">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{skill.name}</span>
                  </div>
                  <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ backgroundColor: theme.primaryColor, width: `${(skill.level / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-4 border-b pb-2 uppercase tracking-wider" style={{ color: theme.primaryColor }}>
              {t('education')}
            </h2>
            <div className="flex flex-col gap-6">
              {educations.map((edu) => (
                <div key={edu.id}>
                  <h3 className="font-bold text-gray-800">{edu.degree}</h3>
                  <p className="text-sm text-gray-600">{edu.school}</p>
                  <p className="text-xs text-gray-500 mt-1">{edu.startDate} - {edu.endDate || 'Present'}</p>
                </div>
              ))}
            </div>
          </section>
        </aside>

        <main className="flex-1 p-8 overflow-y-auto">
          <section className="mb-8">
            <h2 className="text-lg font-bold mb-4 border-b pb-2 uppercase tracking-wider" style={{ color: theme.primaryColor }}>
              Profil
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
              {personalInfo.summary}
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-4 border-b pb-2 uppercase tracking-wider" style={{ color: theme.primaryColor }}>
              {t('experience')}
            </h2>
            <div className="flex flex-col gap-8">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-lg text-gray-800">{exp.position}</h3>
                    <span className="text-xs font-semibold text-gray-500">{exp.startDate} - {exp.endDate || 'Present'}</span>
                  </div>
                  <p className="text-md font-medium" style={{ color: theme.primaryColor }}>{exp.company}, {exp.location}</p>
                  <p className="text-sm text-gray-700 mt-2 leading-relaxed whitespace-pre-wrap">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Moderne;
