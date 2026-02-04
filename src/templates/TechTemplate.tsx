import React from 'react';
import type { TemplateProps } from './TemplateProps';

const TechTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, educations, skills } = data;

  return (
    <div className="flex bg-[#0f172a] min-h-[1123px] text-slate-300 font-mono text-sm leading-relaxed">
      {/* Side Terminal */}
      <div className="w-1/3 bg-[#1e293b] p-8 border-r border-slate-700">
        <div className="mb-12">
           <div className="flex gap-1.5 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
           </div>
           <h1 className="text-2xl font-bold text-white mb-1">{personalInfo.firstName}</h1>
           <h1 className="text-2xl font-bold text-white mb-4">{personalInfo.lastName}</h1>
           <p className="text-emerald-400 font-bold mb-8">_{personalInfo.jobTitle}</p>
        </div>

        <section className="mb-10">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-[0.3em] mb-4">Contact</h2>
          <div className="space-y-2 opacity-80">
            <p className="flex gap-2"><span className="text-emerald-500">→</span> {personalInfo.email}</p>
            <p className="flex gap-2"><span className="text-emerald-500">→</span> {personalInfo.phone}</p>
            <p className="flex gap-2"><span className="text-emerald-500">→</span> {personalInfo.city}</p>
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-[0.3em] mb-6">Tech Stack</h2>
          <div className="space-y-4">
            {skills.map(skill => (
              <div key={skill.id}>
                <div className="flex justify-between mb-1 text-[10px] uppercase">
                  <span>{skill.name}</span>
                  <span className="text-emerald-500">[{'#'.repeat(skill.level)}{'·'.repeat(5-skill.level)}]</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Main Code View */}
      <div className="w-2/3 p-12">
        <section className="mb-12">
          <p className="text-slate-500 mb-2 italic">// profile.json</p>
          <div className="bg-[#1e293b]/50 p-4 rounded-lg border border-slate-800">
             <p className="text-emerald-400">"{personalInfo.summary}"</p>
          </div>
        </section>

        <section className="mb-12">
          <p className="text-slate-500 mb-6 italic">// Experience.log</p>
          <div className="space-y-8">
            {experiences.map(exp => (
              <div key={exp.id} className="border-l-2 border-slate-800 pl-6 py-2 hover:border-emerald-500 transition-colors">
                <div className="flex justify-between items-center mb-2">
                   <h3 className="text-white font-bold">{exp.position}</h3>
                   <span className="text-xs text-slate-500">{exp.startDate} - {exp.endDate}</span>
                </div>
                <p className="text-emerald-400/80 mb-2">@ {exp.company}</p>
                <p className="text-xs opacity-70">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <p className="text-slate-500 mb-6 italic">// Education.sh</p>
          <div className="space-y-4">
            {educations.map(edu => (
              <div key={edu.id} className="flex justify-between">
                <div>
                  <span className="text-emerald-500">λ</span> <span className="text-white">{edu.degree}</span>
                  <p className="text-xs ml-4 opacity-50">{edu.school}</p>
                </div>
                <span className="text-xs text-slate-600">{edu.endDate}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default TechTemplate;
