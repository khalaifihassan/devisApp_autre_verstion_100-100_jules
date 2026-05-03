import React from 'react';
import { CVData } from '../../types/cv';
import TemplateWrapper from '../TemplateWrapper';
import { useTranslation } from 'react-i18next';

const Creative: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = data;

  return (
    <TemplateWrapper>
      <div className="h-full bg-slate-50 flex flex-col">
        <header
          className="p-12 text-white relative overflow-hidden"
          style={{ backgroundColor: theme.primaryColor }}
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full -ml-10 -mb-10" />

          <div className="relative z-10 flex justify-between items-center">
            <div>
              <h1 className="text-5xl font-black tracking-tighter">
                {personalInfo.firstName}<br />
                {personalInfo.lastName}
              </h1>
              <div className="h-2 w-24 bg-white mt-4 mb-4" />
              <p className="text-xl font-light tracking-widest uppercase opacity-90">{personalInfo.jobTitle}</p>
            </div>
            <div className="text-right text-sm font-medium opacity-80">
              <p>{personalInfo.email}</p>
              <p>{personalInfo.phone}</p>
              <p>{personalInfo.address}</p>
            </div>
          </div>
        </header>

        <div className="flex-1 p-12 grid grid-cols-12 gap-12">
          <div className="col-span-4 flex flex-col gap-12">
            <section>
              <h2 className="text-2xl font-black mb-6 rotate-[-2deg] inline-block px-4 py-1 text-white" style={{ backgroundColor: theme.primaryColor }}>
                {t('skills')}
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                  <span
                    key={skill.id}
                    className="px-3 py-1 bg-white shadow-sm rounded-full text-xs font-bold border border-gray-100"
                    style={{ color: theme.primaryColor }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-black mb-6 rotate-[1deg] inline-block px-4 py-1 text-white" style={{ backgroundColor: theme.primaryColor }}>
                {t('education')}
              </h2>
              <div className="flex flex-col gap-6">
                {education.map(edu => (
                  <div key={edu.id} className="bg-white p-4 rounded-xl shadow-sm border-b-4" style={{ borderColor: theme.primaryColor }}>
                    <h3 className="font-black text-sm uppercase">{edu.degree}</h3>
                    <p className="text-xs text-gray-500">{edu.school}</p>
                    <p className="text-[10px] font-bold mt-2 text-gray-400">{edu.startDate} - {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="col-span-8 flex flex-col gap-12">
            <section>
              <h2 className="text-2xl font-black mb-6 border-b-8 border-yellow-400 inline-block">
                {t('summary')}
              </h2>
              <p className="text-sm leading-relaxed text-gray-600 font-medium">
                {personalInfo.summary}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-black mb-8 border-b-8 border-blue-400 inline-block">
                {t('experience')}
              </h2>
              <div className="flex flex-col gap-10">
                {experiences.map(exp => (
                  <div key={exp.id} className="relative">
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="text-lg font-black uppercase text-gray-800">{exp.position}</h3>
                      <span className="text-xs font-black px-2 py-1 bg-gray-200 rounded text-gray-600">
                        {exp.startDate} - {exp.current ? 'NOW' : exp.endDate}
                      </span>
                    </div>
                    <p className="text-sm font-bold mb-3" style={{ color: theme.primaryColor }}>{exp.company} // {exp.location}</p>
                    <p className="text-sm text-gray-600 leading-relaxed italic border-l-4 pl-4 border-gray-200">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </TemplateWrapper>
  );
};

export default Creative;
