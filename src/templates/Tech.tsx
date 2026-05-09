import React from 'react';
import type { CVData } from '../types/cv';
import { Terminal, Cpu, Code2 } from 'lucide-react';

export const Tech: React.FC<{ cv: CVData }> = ({ cv }) => {
  const primaryColor = cv.theme.primaryColor;

  return (
    <div className="p-0 flex flex-col h-full min-h-[297mm] bg-slate-900 text-slate-300 font-mono text-sm">
      <header className="p-12 border-b border-slate-800 flex justify-between items-end">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-emerald-500">
            <Terminal size={24} />
            <span className="text-xs font-bold tracking-widest">SYSTEM_INIT_COMPLETE</span>
          </div>
          <h1 className="text-5xl font-black text-white">
            {'>'} {cv.personalInfo.firstName} {cv.personalInfo.lastName}
          </h1>
          <p className="text-xl font-bold text-emerald-400 underline decoration-2 underline-offset-8">
            {cv.personalInfo.jobTitle}
          </p>
        </div>
        <div className="text-right space-y-1 text-slate-500">
          <p>@ {cv.personalInfo.email}</p>
          <p># {cv.personalInfo.phone}</p>
          <p>/ {cv.personalInfo.address}</p>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-12 gap-0">
        <div className="col-span-8 p-12 space-y-12 border-r border-slate-800">
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <Code2 size={18} style={{ color: primaryColor }} />
              <h2 className="text-lg font-bold uppercase tracking-tighter">exec --profile</h2>
            </div>
            <p className="leading-relaxed text-slate-400">
              {cv.personalInfo.summary}
            </p>
          </section>

          <section className="space-y-8">
            <div className="flex items-center gap-2 text-white">
              <Cpu size={18} style={{ color: primaryColor }} />
              <h2 className="text-lg font-bold uppercase tracking-tighter">exec --experience</h2>
            </div>
            <div className="space-y-10">
              {cv.experience.map((exp) => (
                <div key={exp.id} className="space-y-3 relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1 before:h-full before:bg-slate-800">
                  <div className="flex justify-between items-center">
                    <h3 className="text-white font-bold">{exp.position}</h3>
                    <span className="text-[10px] bg-slate-800 px-2 py-1 rounded text-slate-500">{exp.startDate} // {exp.endDate}</span>
                  </div>
                  <div className="font-bold text-emerald-500">{exp.company}</div>
                  <p className="text-xs text-slate-500 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-4 p-8 space-y-12 bg-slate-950">
          <section className="space-y-6">
            <h2 className="text-white font-bold border-b border-slate-800 pb-2 uppercase tracking-tighter">Stack</h2>
            <div className="grid grid-cols-1 gap-4">
              {cv.skills.map((skill) => (
                <div key={skill.id} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold uppercase">
                    <span>{skill.name}</span>
                    <span style={{ color: primaryColor }}>{skill.level}/5</span>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`h-1.5 flex-1 rounded-sm ${i < skill.level ? '' : 'bg-slate-800'}`}
                        style={i < skill.level ? { backgroundColor: primaryColor } : {}}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-white font-bold border-b border-slate-800 pb-2 uppercase tracking-tighter">Formation</h2>
            <div className="space-y-6">
              {cv.education.map((edu) => (
                <div key={edu.id} className="space-y-1">
                  <h3 className="text-xs font-bold text-white leading-tight">{edu.degree}</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase">{edu.school}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
