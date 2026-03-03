import React from 'react';
import type { CVData } from '../types/cv';

interface TemplateProps {
  data: CVData;
}

export const TechTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div id="cv-template" className="bg-[#0f172a] text-slate-300 p-8 shadow-lg max-w-[21cm] min-h-[29.7cm] font-mono">
      <header className="border-b border-slate-700 pb-8 mb-8">
        <h1 className="text-4xl font-bold text-white tracking-tight">
          <span className="text-cyan-400">&lt;</span>
          {data.personalInfo.fullName.replace(/\s+/g, '')}
          <span className="text-cyan-400"> /&gt;</span>
        </h1>
        <p className="text-xl text-slate-400 mt-2 font-bold">{data.personalInfo.jobTitle}</p>
        <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
          <span>{`{ email: "${data.personalInfo.email}" }`}</span>
          <span>{`{ phone: "${data.personalInfo.phone}" }`}</span>
          <span>{`{ location: "${data.personalInfo.address}" }`}</span>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2 space-y-8">
          <section>
            <h2 className="text-cyan-400 font-bold mb-4">// .summary</h2>
            <p className="text-sm leading-relaxed text-slate-400">{data.personalInfo.summary}</p>
          </section>

          <section>
            <h2 className="text-cyan-400 font-bold mb-4">// .experience</h2>
            <div className="space-y-6">
              {data.experience.map((exp) => (
                <div key={exp.id} className="border-l border-slate-700 pl-4">
                  <h3 className="text-white font-bold">{exp.position}</h3>
                  <p className="text-xs text-cyan-500 font-bold">{exp.company} | {exp.startDate} - {exp.current ? 'PRESENT' : exp.endDate}</p>
                  <p className="text-xs text-slate-500 mt-2 whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-cyan-400 font-bold mb-4">// .education</h2>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="text-white text-sm font-bold">{edu.degree}</h3>
                  <p className="text-xs text-slate-500">{edu.school} | {edu.endDate}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-cyan-400 font-bold mb-4">// .skills</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <span key={skill.id} className="bg-slate-800 text-cyan-400 px-2 py-1 rounded border border-slate-700 text-[10px]">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-cyan-400 font-bold mb-4">// .languages</h2>
            <ul className="text-xs space-y-1">
              {data.languages.map((lang) => (
                <li key={lang.id}>
                  <span className="text-slate-500 font-bold">const</span> {lang.name} = <span className="text-orange-400">"{lang.level}"</span>;
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};
