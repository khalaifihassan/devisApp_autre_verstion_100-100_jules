import React from 'react';
import type { CVData } from '../types';
import { TemplateWrapper } from './TemplateWrapper';

export const Tech: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experiences, education, skills, theme } = data;

  return (
    <TemplateWrapper>
      <div className="flex flex-col h-full bg-[#0a0a0c] text-slate-300 font-mono text-[13px] p-12">
        <header className="border-b pb-8 mb-8" style={{ borderColor: `${theme.primaryColor}4d` }}>
          <div className="mb-2 font-bold flex items-center gap-2" style={{ color: theme.primaryColor }}>
            <span className="animate-pulse inline-block w-3 h-3 rounded-full" style={{ backgroundColor: theme.primaryColor }}></span>
            {'>'} SYSTEM_ROOT / {(personalInfo.firstName || '').toUpperCase()}_{(personalInfo.lastName || '').toUpperCase()}
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">{personalInfo.firstName} {personalInfo.lastName}</h1>
          <div className="text-slate-500 grid grid-cols-2 gap-2 text-xs">
            <span>ROLE: {personalInfo.jobTitle}</span>
            <span>LOC: {personalInfo.city}</span>
            <span>EMAIL: {personalInfo.email}</span>
            <span>PHONE: {personalInfo.phone}</span>
          </div>
        </header>

        <div className="grid grid-cols-3 gap-12 flex-1">
          <div className="col-span-2 space-y-10">
            <section>
              <h2 className="text-white font-bold border-l-4 pl-3 mb-6 uppercase tracking-wider text-sm" style={{ borderColor: theme.primaryColor }}>Experience.log()</h2>
              <div className="space-y-8">
                {experiences.map(exp => (
                  <div key={exp.id} className="group border border-slate-800 p-4 transition-colors">
                    <div className="flex justify-between text-white font-bold mb-1">
                      <span>{exp.position}</span>
                      <span style={{ color: theme.primaryColor }}>[{exp.startDate} - {exp.current ? 'NOW' : exp.endDate}]</span>
                    </div>
                    <div className="text-slate-500 text-xs mb-3 italic">@ {exp.company}, {exp.city}</div>
                    <p className="text-slate-400 leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-white font-bold border-l-4 pl-3 mb-6 uppercase tracking-wider text-sm" style={{ borderColor: theme.primaryColor }}>Education.init()</h2>
              <div className="space-y-4">
                {education.map(edu => (
                  <div key={edu.id}>
                    <div className="text-white font-bold">{'>>'} {edu.degree}</div>
                    <div className="text-slate-500">{edu.school} | {edu.startDate} - {edu.endDate}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-10">
            <section>
              <h2 className="text-white font-bold border-l-4 border-emerald-500 pl-3 mb-6 uppercase tracking-wider text-sm">Profile.md</h2>
              <p className="leading-relaxed opacity-80">{personalInfo.summary}</p>
            </section>

            <section>
              <h2 className="text-white font-bold border-l-4 pl-3 mb-6 uppercase tracking-wider text-sm" style={{ borderColor: theme.primaryColor }}>TechStack[]</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                  <div key={skill.id} className="px-2 py-1 border text-[11px] rounded" style={{ backgroundColor: `${theme.primaryColor}1a`, borderColor: `${theme.primaryColor}4d`, color: theme.primaryColor }}>
                    {skill.name}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <footer className="mt-auto pt-8 border-t border-slate-800 text-[10px] text-slate-600 flex justify-between">
           <span>BUILD_VERSION: 1.0.4-STABLE</span>
           <span>CHECKSUM: {Math.random().toString(16).slice(2, 10)}</span>
        </footer>
      </div>
    </TemplateWrapper>
  );
};
