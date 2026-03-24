import React from 'react';
import type { CVData } from '../types/cv';

const Tech: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experiences, educations, skills, settings } = data;

  return (
    <div className="h-full flex flex-col font-mono bg-slate-900 text-slate-300 overflow-hidden" style={{ fontSize: settings.fontSize }}>
      <header className="p-12 border-b border-slate-800 flex justify-between items-end">
        <div className="space-y-4">
          <h1 className="text-4xl font-black text-white leading-none tracking-tight">
            <span className="text-emerald-500">&gt;</span> {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <p className="text-xl font-bold text-emerald-400 opacity-80 uppercase tracking-widest leading-none">
            [{personalInfo.jobTitle}]
          </p>
        </div>
        <div className="text-right text-xs font-mono text-slate-500 uppercase tracking-widest space-y-2 italic">
          {personalInfo.email && <div className="flex items-center justify-end gap-2 text-slate-300"><span>Email:</span> {personalInfo.email}</div>}
          {personalInfo.phone && <div className="flex items-center justify-end gap-2 text-slate-300"><span>Phone:</span> {personalInfo.phone}</div>}
          {personalInfo.address && <div className="flex items-center justify-end gap-2 text-slate-300"><span>Loc:</span> {personalInfo.address}</div>}
        </div>
      </header>

      <main className="flex-1 p-12 grid grid-cols-12 gap-16 overflow-y-auto">
        <div className="col-span-8 space-y-16">
          <section className="space-y-6">
            <h2 className="text-xs font-black uppercase tracking-widest text-emerald-500 mb-4 inline-block border-b-2 border-emerald-500/30 pb-1 flex items-center gap-2">
              <span className="animate-pulse opacity-50 block w-1.5 h-1.5 rounded-full bg-emerald-500" /> Profil_Summary.json
            </h2>
            <p className="text-sm leading-relaxed text-slate-400 font-medium">"{personalInfo.summary}"</p>
          </section>

          <section className="space-y-12">
            <h2 className="text-xs font-black uppercase tracking-widest text-emerald-500 mb-4 inline-block border-b-2 border-emerald-500/30 pb-1 flex items-center gap-2">
              <span className="animate-pulse opacity-50 block w-1.5 h-1.5 rounded-full bg-emerald-500" /> Experiences.sh
            </h2>
            <div className="space-y-10">
              {experiences.map((exp) => (
                <div key={exp.id} className="group relative pl-6 border-l-2 border-slate-700 hover:border-emerald-500/50 transition-colors">
                  <div className="font-black text-lg text-white mb-1 leading-tight">{exp.position}</div>
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-500 mb-4 uppercase tracking-widest">
                    <span className="text-emerald-400">{exp.company} @ {exp.location}</span>
                    <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-400">{exp.startDate} :: {exp.current ? 'CURR' : exp.endDate}</span>
                  </div>
                  <p className="text-xs text-slate-400 font-medium whitespace-pre-line leading-relaxed text-justify opacity-80">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="col-span-4 space-y-16">
          <section className="space-y-8">
            <h2 className="text-xs font-black uppercase tracking-widest text-emerald-500 mb-4 inline-block border-b-2 border-emerald-500/30 pb-1 flex items-center gap-2">
              <span className="animate-pulse opacity-50 block w-1.5 h-1.5 rounded-full bg-emerald-500" /> Stack.yml
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {skills.map((skill) => (
                <div key={skill.id} className="space-y-2">
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-300 flex justify-between">
                    <span>{skill.name}</span>
                    <span className="text-emerald-500 opacity-50">{skill.level}/5</span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <div key={lvl} className={`h-1.5 flex-1 rounded-sm ${lvl <= skill.level ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-slate-800'}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-8">
            <h2 className="text-xs font-black uppercase tracking-widest text-emerald-500 mb-4 inline-block border-b-2 border-emerald-500/30 pb-1 flex items-center gap-2">
              <span className="animate-pulse opacity-50 block w-1.5 h-1.5 rounded-full bg-emerald-500" /> Education.ts
            </h2>
            <div className="space-y-8">
              {educations.map((edu) => (
                <div key={edu.id} className="space-y-2 border-l-2 border-slate-700 pl-4 py-1">
                  <div className="font-black text-white text-sm leading-tight">{edu.degree}</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{edu.school}</div>
                  <div className="text-[9px] font-black text-emerald-400 opacity-60 uppercase">{edu.startDate} – {edu.endDate}</div>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </main>
    </div>
  );
};

export default Tech;
