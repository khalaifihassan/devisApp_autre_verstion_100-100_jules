import React from 'react';
import { CVData } from '../../types/cv';
import TemplateWrapper from '../TemplateWrapper';
import { useTranslation } from 'react-i18next';

const Tech: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = data;

  return (
    <TemplateWrapper>
      <div className="bg-[#0f172a] h-full text-slate-300 p-12 font-mono text-sm">
        <header className="mb-12 border-l-4 pl-6" style={{ borderColor: theme.primaryColor }}>
          <h1 className="text-4xl font-bold text-white tracking-tighter mb-2">
            {personalInfo.firstName.toLowerCase()}.{personalInfo.lastName.toLowerCase()}()
          </h1>
          <p className="text-xl text-slate-400 mb-4 font-bold">{'>>'} {personalInfo.jobTitle}</p>
          <div className="flex gap-6 text-xs text-slate-500">
            <span>email: "{personalInfo.email}"</span>
            <span>loc: "{personalInfo.address}"</span>
          </div>
        </header>

        <div className="grid grid-cols-12 gap-12">
          <div className="col-span-8 flex flex-col gap-10">
            <section>
              <h2 className="text-white font-bold mb-4 flex items-center gap-2">
                <span style={{ color: theme.primaryColor }}>#</span> {t('experience')}
              </h2>
              <div className="flex flex-col gap-8">
                {experiences.map(exp => (
                  <div key={exp.id} className="relative pl-4 border-l border-slate-700">
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="text-white font-bold">{exp.position}</h3>
                      <span className="text-[10px] text-slate-500">[{exp.startDate} - {exp.current ? 'HEAD' : exp.endDate}]</span>
                    </div>
                    <p className="text-xs mb-2" style={{ color: theme.primaryColor }}>@ {exp.company}</p>
                    <p className="text-xs leading-relaxed opacity-80">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-white font-bold mb-4 flex items-center gap-2">
                <span style={{ color: theme.primaryColor }}>#</span> {t('education')}
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {education.map(edu => (
                  <div key={edu.id} className="bg-slate-800/50 p-4 rounded border border-slate-700/50">
                    <h3 className="text-white font-bold text-xs uppercase">{edu.degree}</h3>
                    <p className="text-[10px] text-slate-400 mt-1">{edu.school} // {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="col-span-4">
            <section className="bg-slate-800/30 p-6 rounded-xl border border-slate-800">
               <h2 className="text-white font-bold mb-6 flex items-center gap-2">
                <span style={{ color: theme.primaryColor }}>#</span> {t('skills')}
              </h2>
              <div className="flex flex-col gap-4">
                {skills.map(skill => (
                  <div key={skill.id}>
                    <div className="flex justify-between text-[10px] mb-1">
                      <span>{skill.name}</span>
                      <span>{skill.level * 20}%</span>
                    </div>
                    <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ backgroundColor: theme.primaryColor, width: `${skill.level * 20}%` }}
                      />
                    </div>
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

export default Tech;
