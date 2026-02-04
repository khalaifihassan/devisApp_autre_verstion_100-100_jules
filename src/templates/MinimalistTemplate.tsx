import React from 'react';
import type { TemplateProps } from './ModernTemplate';

export const MinimalistTemplate: React.FC<TemplateProps> = ({ data, font }) => {
  return (
    <div style={{ fontFamily: font }} className="p-12 bg-white min-h-[1122px] w-[794px] shadow-lg mx-auto text-gray-800">
      <header className="mb-12 text-center">
        <h1 className="text-3xl font-light tracking-[0.2em] uppercase mb-2">{data.personalInfo.firstName} {data.personalInfo.lastName}</h1>
        <p className="text-xs tracking-widest uppercase text-gray-500">{data.personalInfo.jobTitle}</p>
      </header>

      <div className="grid grid-cols-3 gap-12">
        <div className="col-span-1 space-y-8">
          <section>
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">Contact</h2>
            <div className="text-xs space-y-2">
              <p>{data.personalInfo.email}</p>
              <p>{data.personalInfo.phone}</p>
              <p>{data.personalInfo.city}</p>
            </div>
          </section>

          <section>
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">Compétences</h2>
            <div className="text-xs space-y-1">
              {data.skills.map(s => <p key={s.id}>{s.name}</p>)}
            </div>
          </section>
        </div>

        <div className="col-span-2 space-y-8">
          <section>
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">À propos</h2>
            <p className="text-xs leading-relaxed">{data.personalInfo.summary}</p>
          </section>

          <section>
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">Expérience</h2>
            <div className="space-y-6">
              {data.experiences.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xs font-bold uppercase">{exp.position}</h3>
                    <span className="text-[9px] text-gray-400">{exp.startDate} — {exp.endDate}</span>
                  </div>
                  <p className="text-[10px] text-gray-500 mb-2">{exp.company}</p>
                  <p className="text-[10px] leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
