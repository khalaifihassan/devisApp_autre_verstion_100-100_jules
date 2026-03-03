import React from 'react';
import type { CVData } from '../types/cv';

interface TemplateProps {
  data: CVData;
}

export const MinimalistTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div id="cv-template" className="bg-white p-12 shadow-lg max-w-[21cm] min-h-[29.7cm] font-light flex flex-col gap-10">
      <header className="text-center">
        <h1 className="text-5xl font-extralight tracking-widest text-gray-900 uppercase">{data.personalInfo.fullName}</h1>
        <p className="text-sm tracking-[0.3em] text-gray-500 mt-4 uppercase">{data.personalInfo.jobTitle}</p>
        <div className="flex justify-center gap-6 mt-6 text-[10px] text-gray-400 uppercase tracking-widest">
          <span>{data.personalInfo.email}</span>
          <span>•</span>
          <span>{data.personalInfo.phone}</span>
          <span>•</span>
          <span>{data.personalInfo.address}</span>
        </div>
      </header>

      <section className="max-w-2xl mx-auto text-center">
        <p className="text-gray-600 leading-relaxed text-sm font-normal">{data.personalInfo.summary}</p>
      </section>

      <div className="space-y-12">
        <section>
          <h2 className="text-xs font-bold tracking-[0.5em] text-gray-900 uppercase text-center mb-8">Expériences</h2>
          <div className="space-y-10">
            {data.experience.map((exp) => (
              <div key={exp.id} className="text-center">
                <h3 className="text-sm font-bold uppercase tracking-widest">{exp.position}</h3>
                <p className="text-xs text-gray-500 mt-1">{exp.company} | {exp.startDate} — {exp.current ? 'Présent' : exp.endDate}</p>
                <p className="text-xs text-gray-600 mt-4 leading-relaxed max-w-xl mx-auto">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold tracking-[0.5em] text-gray-900 uppercase text-center mb-8">Formation</h2>
          <div className="space-y-6 text-center">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <h3 className="text-sm font-bold uppercase tracking-widest">{edu.degree}</h3>
                <p className="text-xs text-gray-500 mt-1">{edu.school} | {edu.startDate} — {edu.endDate}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold tracking-[0.5em] text-gray-900 uppercase text-center mb-8">Compétences</h2>
          <div className="flex justify-center flex-wrap gap-x-8 gap-y-4 text-[10px] text-gray-500 uppercase tracking-[0.2em]">
            {data.skills.map((skill) => (
              <span key={skill.id}>{skill.name}</span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
