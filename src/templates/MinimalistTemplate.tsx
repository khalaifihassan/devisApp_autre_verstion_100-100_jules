import React from 'react';
import type { TemplateProps } from './TemplateProps';

const MinimalistTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, skills } = data;

  return (
    <div className="p-16 bg-white min-h-[1123px] text-zinc-900 font-light max-w-4xl mx-auto">
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-extralight tracking-widest uppercase mb-2">
          {personalInfo.firstName} <span className="font-medium">{personalInfo.lastName}</span>
        </h1>
        <p className="text-zinc-500 uppercase tracking-widest text-sm mb-6">{personalInfo.jobTitle}</p>
        <div className="h-px w-24 bg-zinc-300 mx-auto mb-6" />
        <p className="text-sm text-zinc-400 space-x-4">
          <span>{personalInfo.email}</span>
          <span>•</span>
          <span>{personalInfo.phone}</span>
          <span>•</span>
          <span>{personalInfo.city}</span>
        </p>
      </header>

      <div className="space-y-12">
        <section>
          <p className="text-zinc-600 leading-relaxed text-center max-w-2xl mx-auto italic">
            "{personalInfo.summary}"
          </p>
        </section>

        <section>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-8 text-center">Expérience</h2>
          <div className="space-y-10">
            {experiences.map(exp => (
              <div key={exp.id} className="relative pl-8 border-l border-zinc-100">
                <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-200" />
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="text-lg font-normal">{exp.position}</h3>
                  <span className="text-xs uppercase text-zinc-400">{exp.startDate} — {exp.endDate}</span>
                </div>
                <p className="text-sm font-medium text-zinc-600 mb-3">{exp.company}</p>
                <p className="text-sm text-zinc-500 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-8 text-center">Compétences</h2>
          <div className="flex justify-center flex-wrap gap-x-8 gap-y-4">
            {skills.map(skill => (
              <span key={skill.id} className="text-sm text-zinc-600 uppercase tracking-wider">
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default MinimalistTemplate;
