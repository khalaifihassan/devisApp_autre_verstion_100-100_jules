import React from 'react';
import type { CVData } from '../types';

interface Props {
  data: CVData;
}

const MinimalTemplate: React.FC<Props> = ({ data }) => {
  const { personalInfo, experiences, education, skills } = data;

  return (
    <div id="cv-preview" className="bg-white p-12 w-[210mm] min-h-[297mm] mx-auto text-gray-700 font-light">
      <header className="mb-12">
        <h1 className="text-3xl font-extralight text-black tracking-widest uppercase">{personalInfo.fullName || 'Nom'}</h1>
        <p className="text-sm text-gray-500 mt-1 tracking-wider uppercase">{personalInfo.jobTitle || 'Poste'}</p>
        <div className="mt-4 text-xs text-gray-400 space-x-4">
          <span>{personalInfo.email}</span>
          <span>{personalInfo.phone}</span>
          <span>{personalInfo.website}</span>
        </div>
      </header>

      <div className="space-y-12">
        <section className="grid grid-cols-4 gap-4">
          <div className="text-xs font-bold uppercase tracking-widest text-black">À propos</div>
          <div className="col-span-3 text-sm leading-relaxed">{personalInfo.summary}</div>
        </section>

        <section className="grid grid-cols-4 gap-4">
          <div className="text-xs font-bold uppercase tracking-widest text-black">Expérience</div>
          <div className="col-span-3 space-y-8">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="text-sm font-bold text-black uppercase tracking-tight">{exp.position} / {exp.company}</div>
                <div className="text-[10px] text-gray-400 uppercase mb-2">{exp.startDate} — {exp.current ? 'Présent' : exp.endDate}</div>
                <p className="text-sm whitespace-pre-line leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-4 gap-4">
          <div className="text-xs font-bold uppercase tracking-widest text-black">Formation</div>
          <div className="col-span-3 space-y-4">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="text-sm font-bold text-black uppercase tracking-tight">{edu.degree}</div>
                <div className="text-sm text-gray-500">{edu.school}</div>
                <div className="text-[10px] text-gray-400 uppercase">{edu.startDate} — {edu.endDate}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-4 gap-4">
          <div className="text-xs font-bold uppercase tracking-widest text-black">Expertise</div>
          <div className="col-span-3 flex flex-wrap gap-x-6 gap-y-2">
            {skills.map((skill) => (
              <span key={skill.id} className="text-sm uppercase tracking-wider">{skill.name}</span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default MinimalTemplate;
