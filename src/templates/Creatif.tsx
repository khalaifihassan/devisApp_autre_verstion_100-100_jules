import React from 'react';
import { CVData } from '../types/cv';
import TemplateWrapper from './TemplateWrapper';
import { useTranslation } from 'react-i18next';

const Creatif: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = data;

  return (
    <TemplateWrapper>
      <div className="flex h-full min-h-[297mm]">
        <aside className="w-1/3 text-white p-10 flex flex-col" style={{ backgroundColor: theme.primaryColor }}>
          <div className="mb-12">
            <div className="w-32 h-32 bg-white/20 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl font-bold">
              {personalInfo.firstName?.[0]}{personalInfo.lastName?.[0]}
            </div>
            <h1 className="text-3xl font-bold text-center leading-tight">
              {personalInfo.firstName}<br />{personalInfo.lastName}
            </h1>
            <p className="text-center mt-4 opacity-80 uppercase tracking-widest text-sm">{personalInfo.jobTitle}</p>
          </div>

          <section className="mb-10">
            <h2 className="text-lg font-bold border-b border-white/30 mb-4 pb-2 uppercase tracking-wider">{t('personalInfo')}</h2>
            <div className="space-y-4 text-sm">
              <div>
                <p className="opacity-60">{t('email')}</p>
                <p>{personalInfo.email}</p>
              </div>
              <div>
                <p className="opacity-60">{t('phone')}</p>
                <p>{personalInfo.phone}</p>
              </div>
              <div>
                <p className="opacity-60">{t('address')}</p>
                <p>{personalInfo.address}</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold border-b border-white/30 mb-4 pb-2 uppercase tracking-wider">{t('skills')}</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill.id} className="px-3 py-1 bg-white/20 rounded-full text-xs">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        </aside>

        <main className="w-2/3 p-12 bg-white">
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
              <span className="w-8 h-1 mr-3" style={{ backgroundColor: theme.primaryColor }}></span>
              {t('summary')}
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg italic">"{personalInfo.summary}"</p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-8 text-gray-800 flex items-center">
              <span className="w-8 h-1 mr-3" style={{ backgroundColor: theme.primaryColor }}></span>
              {t('experience')}
            </h2>
            <div className="space-y-8">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="text-xl font-bold text-gray-800">{exp.company}</h3>
                    <span className="text-sm font-bold" style={{ color: theme.primaryColor }}>{exp.startDate} - {exp.current ? t('current') : exp.endDate}</span>
                  </div>
                  <p className="text-lg mb-3 font-medium text-gray-600">{exp.position}</p>
                  <p className="text-gray-500 whitespace-pre-wrap leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-8 text-gray-800 flex items-center">
              <span className="w-8 h-1 mr-3" style={{ backgroundColor: theme.primaryColor }}></span>
              {t('education')}
            </h2>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id} className="flex gap-4">
                  <div className="text-sm font-bold min-w-[100px]" style={{ color: theme.primaryColor }}>{edu.startDate} - {edu.endDate}</div>
                  <div>
                    <h3 className="font-bold text-gray-800">{edu.school}</h3>
                    <p className="text-gray-600">{edu.degree}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </TemplateWrapper>
  );
};

export default Creatif;
