import React from 'react';
import type { CVData } from '../types/cv';
import { useTranslation } from 'react-i18next';

const Professionnel: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, educations, skills, theme } = data;

  return (
    <div className="p-12 flex flex-col gap-8 h-full bg-white">
      <header className="flex justify-between border-b-2 pb-8" style={{ borderColor: theme.primaryColor }}>
        <div>
          <h1 className="text-4xl font-black tracking-tighter" style={{ color: theme.primaryColor }}>
            {(personalInfo.firstName || '')} {(personalInfo.lastName || '').toUpperCase()}
          </h1>
          <p className="text-xl font-medium text-gray-600 mt-1">{personalInfo.title}</p>
        </div>
        <div className="text-right text-sm text-gray-500 flex flex-col gap-1">
          <p>{personalInfo.phone}</p>
          <p>{personalInfo.email}</p>
          <p>{personalInfo.address}</p>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-12 flex-1">
        <div className="col-span-2 flex flex-col gap-10">
          <section>
            <h2 className="text-xl font-bold uppercase mb-4 flex items-center gap-2">
              <span className="w-8 h-1" style={{ backgroundColor: theme.primaryColor }}></span>
              {t('experience')}
            </h2>
            <div className="flex flex-col gap-8">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <h3 className="font-bold text-lg">{exp.position}</h3>
                  <div className="flex justify-between text-sm mb-2 italic text-gray-600">
                    <span>{exp.company} | {exp.location}</span>
                    <span>{exp.startDate} - {exp.endDate || 'Present'}</span>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase mb-4 flex items-center gap-2">
              <span className="w-8 h-1" style={{ backgroundColor: theme.primaryColor }}></span>
              {t('education')}
            </h2>
            <div className="flex flex-col gap-6">
              {educations.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold">{edu.degree}</h3>
                    <span className="text-xs text-gray-500">{edu.startDate} - {edu.endDate || 'Present'}</span>
                  </div>
                  <p className="text-sm text-gray-600">{edu.school}, {edu.location}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-1 flex flex-col gap-10">
          <section>
            <h2 className="text-xl font-bold uppercase mb-4 border-b-2 pb-2" style={{ borderColor: theme.primaryColor }}>
              Profil
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{personalInfo.summary}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase mb-4 border-b-2 pb-2" style={{ borderColor: theme.primaryColor }}>
              {t('skills')}
            </h2>
            <ul className="grid grid-cols-1 gap-2">
              {skills.map((skill) => (
                <li key={skill.id} className="flex items-center gap-2 text-sm">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.primaryColor }}></span>
                  <span className="font-medium">{skill.name}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Professionnel;
