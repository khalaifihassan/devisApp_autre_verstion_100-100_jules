import React from 'react';
import { CVData } from '../types/cv';
import TemplateWrapper from './TemplateWrapper';
import { useTranslation } from 'react-i18next';

const Tech: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = data;

  return (
    <TemplateWrapper>
      <div className="bg-[#0f172a] text-slate-300 min-h-[297mm] font-mono p-12">
        <header className="mb-12 border-b border-slate-700 pb-8">
          <div className="text-emerald-400 mb-2 font-bold">{'>>'} INITIALIZING_PROFILE...</div>
          <h1 className="text-5xl font-black text-white mb-2 tracking-tight">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <p className="text-xl text-emerald-400 tracking-widest">{personalInfo.jobTitle?.toUpperCase()}</p>

          <div className="grid grid-cols-2 gap-4 mt-8 text-xs text-slate-400">
            <div><span className="text-emerald-400">EMAIL:</span> {personalInfo.email}</div>
            <div><span className="text-emerald-400">PHONE:</span> {personalInfo.phone}</div>
            <div><span className="text-emerald-400">LOC:</span> {personalInfo.address}</div>
            {personalInfo.website && <div><span className="text-emerald-400">WEB:</span> {personalInfo.website}</div>}
          </div>
        </header>

        <section className="mb-12">
          <div className="text-emerald-400 text-xs mb-4 font-bold">{'//'} SUMMARY</div>
          <p className="text-slate-400 leading-relaxed border-l-2 border-emerald-400 pl-6 py-2 bg-slate-800/30">
            {personalInfo.summary}
          </p>
        </section>

        <div className="grid grid-cols-12 gap-12">
          <div className="col-span-7">
            <section className="mb-12">
              <div className="text-emerald-400 text-xs mb-6 font-bold">{'//'} WORK_EXPERIENCE</div>
              <div className="space-y-10">
                {experiences.map((exp) => (
                  <div key={exp.id} className="relative group">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-2 w-2 rounded-full bg-emerald-400"></div>
                      <h3 className="text-white font-bold text-lg uppercase">{exp.position}</h3>
                    </div>
                    <div className="text-emerald-400 text-sm mb-3">
                      {exp.company} | {exp.startDate} - {exp.current ? 'PRESENT' : exp.endDate}
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="col-span-5">
            <section className="mb-12">
              <div className="text-emerald-400 text-xs mb-6 font-bold">{'//'} TECH_STACK</div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                {skills.map((skill) => (
                  <div key={skill.id}>
                    <div className="text-xs text-white mb-2 font-bold uppercase tracking-wider">{skill.name}</div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 ${i <= skill.level ? 'bg-emerald-400' : 'bg-slate-700'}`}
                        ></div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="text-emerald-400 text-xs mb-6 font-bold">{'//'} ACADEMIC_CREDENTIALS</div>
              <div className="space-y-6">
                {education.map((edu) => (
                  <div key={edu.id} className="bg-slate-800/50 p-4 rounded border border-slate-700">
                    <h3 className="text-white font-bold text-sm uppercase">{edu.school}</h3>
                    <p className="text-emerald-400 text-xs mt-1">{edu.degree}</p>
                    <p className="text-slate-500 text-[10px] mt-2 italic">{edu.startDate} - {edu.endDate}</p>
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
