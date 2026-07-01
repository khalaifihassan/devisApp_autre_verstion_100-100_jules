import React from 'react';
import { CVData } from '../types/cv';
import TemplateWrapper from './TemplateWrapper';
import { useTranslation } from 'react-i18next';

const Professionnel: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = data;

  return (
    <TemplateWrapper>
      <div className="p-12 font-serif">
        <header className="border-b-4 pb-6 mb-8 text-center" style={{ borderColor: theme.primaryColor }}>
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <p className="text-lg mt-1 font-sans text-gray-600 uppercase tracking-widest">{personalInfo.jobTitle}</p>
          <div className="flex justify-center gap-6 mt-4 text-sm font-sans text-gray-500">
            <span>{personalInfo.email}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.address}</span>
          </div>
        </header>

        <section className="mb-10">
          <h2 className="text-lg font-bold uppercase mb-4 tracking-widest border-l-4 pl-3" style={{ borderLeftColor: theme.primaryColor }}>
            {t('summary')}
          </h2>
          <p className="text-gray-700 leading-relaxed font-sans">{personalInfo.summary}</p>
        </section>

        <div className="grid grid-cols-3 gap-10">
          <div className="col-span-2">
            <section className="mb-10">
              <h2 className="text-lg font-bold uppercase mb-4 tracking-widest border-l-4 pl-3" style={{ borderLeftColor: theme.primaryColor }}>
                {t('experience')}
              </h2>
              {experiences.map((exp) => (
                <div key={exp.id} className="mb-8">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-gray-900 text-lg">{exp.company}</h3>
                    <span className="text-sm text-gray-500 font-sans">{exp.startDate} — {exp.current ? t('current') : exp.endDate}</span>
                  </div>
                  <p className="italic text-gray-700 mb-2">{exp.position} | {exp.location}</p>
                  <p className="text-gray-600 font-sans text-sm leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                </div>
              ))}
            </section>
          </div>

          <div className="col-span-1">
            <section className="mb-10">
              <h2 className="text-lg font-bold uppercase mb-4 tracking-widest border-l-4 pl-3" style={{ borderLeftColor: theme.primaryColor }}>
                {t('skills')}
              </h2>
              <ul className="space-y-2 font-sans">
                {skills.map((skill) => (
                  <li key={skill.id} className="flex justify-between items-center text-sm">
                    <span className="text-gray-700">{skill.name}</span>
                    <span className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full ${i <= skill.level ? '' : 'bg-gray-200'}`}
                          style={i <= skill.level ? { backgroundColor: theme.primaryColor } : {}}
                        />
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold uppercase mb-4 tracking-widest border-l-4 pl-3" style={{ borderLeftColor: theme.primaryColor }}>
                {t('education')}
              </h2>
              {education.map((edu) => (
                <div key={edu.id} className="mb-4">
                  <p className="font-bold text-sm text-gray-900">{edu.school}</p>
                  <p className="text-xs text-gray-600">{edu.degree}</p>
                  <p className="text-xs text-gray-500 font-sans">{edu.startDate} - {edu.endDate}</p>
                </div>
              ))}
            </section>
          </div>
        </div>
      </div>
    </TemplateWrapper>
  );
};

export default Professionnel;
