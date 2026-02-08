import React from 'react';
import type { CVData } from '../types';

interface Props {
  data: CVData;
}

const TechTemplate: React.FC<Props> = ({ data }) => {
  const { personalInfo, experiences, education, skills, projects } = data;

  return (
    <div id="cv-preview" className="bg-[#0f172a] p-10 w-[210mm] min-h-[297mm] mx-auto text-slate-300 font-mono">
      <header className="border-b border-cyan-500/30 pb-8 mb-10 flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tight underline decoration-cyan-500 decoration-4 underline-offset-8">
            {personalInfo.fullName || 'Root@User'}
          </h1>
          <p className="text-xl text-cyan-400 mt-4 font-bold tracking-widest">{personalInfo.jobTitle || 'Full Stack Dev'}</p>
        </div>
        <div className="text-right text-xs space-y-1 font-bold">
          <p className="text-slate-400"># EMAIL: <span className="text-cyan-500">{personalInfo.email}</span></p>
          <p className="text-slate-400"># PHONE: <span className="text-cyan-500">{personalInfo.phone}</span></p>
          <p className="text-slate-400"># SITE: <span className="text-cyan-500">{personalInfo.website}</span></p>
        </div>
      </header>

      <div className="space-y-10">
        <section>
          <h2 className="text-sm font-black text-cyan-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
            <span className="w-8 h-[2px] bg-cyan-500"></span> 01. Summary
          </h2>
          <p className="text-sm leading-relaxed text-slate-400 border-l-2 border-slate-700 pl-4">{personalInfo.summary}</p>
        </section>

        <section>
          <h2 className="text-sm font-black text-cyan-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
            <span className="w-8 h-[2px] bg-cyan-500"></span> 02. Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill.id} className="text-xs bg-slate-800 text-cyan-400 border border-cyan-500/20 px-3 py-1 rounded">
                {`[ ${skill.name} ]`}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-black text-cyan-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
            <span className="w-8 h-[2px] bg-cyan-500"></span> 03. Experience
          </h2>
          <div className="space-y-8">
            {experiences.map((exp) => (
              <div key={exp.id} className="relative group">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-white font-bold tracking-tight">
                    <span className="text-cyan-500">{'> '}</span>{exp.position} <span className="text-slate-500">@</span> {exp.company}
                  </h3>
                  <span className="text-[10px] font-bold text-slate-500 italic bg-slate-900 px-2 py-1 rounded border border-slate-800">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <p className="text-xs text-slate-400 whitespace-pre-line leading-relaxed mb-2">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        {projects && projects.length > 0 && (
          <section>
            <h2 className="text-sm font-black text-cyan-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-cyan-500"></span> 04. Projects
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {projects.map((proj) => (
                <div key={proj.id} className="bg-slate-900/50 p-4 border border-slate-800 rounded">
                  <h3 className="text-white text-sm font-bold mb-1">{proj.name}</h3>
                  <p className="text-[10px] text-slate-500 mb-2">{proj.description}</p>
                  <a href={proj.link} className="text-[10px] text-cyan-500 font-bold hover:underline underline-offset-2">View Source _</a>
                </div>
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="text-sm font-black text-cyan-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
            <span className="w-8 h-[2px] bg-cyan-500"></span> 05. Education
          </h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id}>
                <h3 className="text-slate-200 text-sm font-bold underline decoration-cyan-500/50">{edu.degree}</h3>
                <p className="text-xs text-slate-500 mt-1">{edu.school} // {edu.startDate} - {edu.endDate}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default TechTemplate;
