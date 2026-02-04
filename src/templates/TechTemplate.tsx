import React from 'react';
import type { TemplateProps } from './ModernTemplate';

export const TechTemplate: React.FC<TemplateProps> = ({ data, color, font }) => {
  return (
    <div style={{ fontFamily: font }} className="p-8 bg-slate-900 text-slate-300 min-h-[1122px] w-[794px] shadow-lg mx-auto">
      <header className="mb-12 border-l-4 pl-6" style={{ borderColor: color }}>
        <h1 className="text-4xl font-mono font-bold text-white tracking-tighter">{data.personalInfo.firstName} {data.personalInfo.lastName}</h1>
        <p className="text-xl font-mono" style={{ color }}>{'>'} {data.personalInfo.jobTitle}</p>
        <div className="mt-4 flex gap-4 text-xs font-mono opacity-60">
          <span>{data.personalInfo.email}</span>
          <span>{data.personalInfo.github || 'github.com/profile'}</span>
          <span>{data.personalInfo.city}</span>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-10">
        <div className="col-span-2 space-y-10">
          <section>
            <h2 className="text-sm font-mono font-bold text-white mb-6 flex items-center gap-2">
              <span style={{ color }}>01.</span> EXPÉRIENCE
              <span className="flex-1 h-px bg-slate-800"></span>
            </h2>
            <div className="space-y-8">
              {data.experiences.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-white font-bold">{exp.position}</h3>
                    <span className="text-xs font-mono opacity-50">{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <p className="text-xs font-mono mb-3" style={{ color }}>@ {exp.company}</p>
                  <p className="text-sm leading-relaxed opacity-80">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-mono font-bold text-white mb-6 flex items-center gap-2">
              <span style={{ color }}>02.</span> ÉDUCATION
              <span className="flex-1 h-px bg-slate-800"></span>
            </h2>
            <div className="space-y-4">
              {data.education.map(edu => (
                <div key={edu.id}>
                  <h3 className="text-white text-sm font-bold">{edu.degree}</h3>
                  <p className="text-xs opacity-60">{edu.school} | {edu.startDate} - {edu.endDate}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-10">
          <section>
            <h2 className="text-sm font-mono font-bold text-white mb-4 tracking-widest uppercase">Stack</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map(s => (
                <span key={s.id} className="text-[10px] font-mono px-2 py-1 rounded bg-slate-800 border border-slate-700" style={{ borderLeftColor: color, borderLeftWidth: '2px' }}>
                  {s.name}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-mono font-bold text-white mb-4 tracking-widest uppercase">Summary</h2>
            <p className="text-xs leading-relaxed opacity-70 font-mono">
              {data.personalInfo.summary}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
