import React from 'react';
import type { TemplateProps } from './TemplateProps';

const ClassicTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, educations, skills } = data;

  return (
    <div className="p-16 bg-white min-h-[1123px] text-black font-serif text-[12pt] leading-snug">
      <header className="text-center mb-8 border-b border-black pb-4">
        <h1 className="text-3xl font-bold uppercase mb-1">{personalInfo.firstName} {personalInfo.lastName}</h1>
        <div className="text-sm">
          <p>{personalInfo.address}, {personalInfo.city}, {personalInfo.country} | {personalInfo.phone} | {personalInfo.email}</p>
          {personalInfo.linkedin && <p>LinkedIn: {personalInfo.linkedin}</p>}
        </div>
      </header>

      <section className="mb-6">
        <h2 className="text-lg font-bold uppercase border-b border-black mb-2">Objectif Professionnel</h2>
        <p>{personalInfo.summary}</p>
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-bold uppercase border-b border-black mb-2">Expériences Professionnelles</h2>
        <div className="space-y-4">
          {experiences.map(exp => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline font-bold">
                <h3>{exp.company}, {exp.location}</h3>
                <span>{exp.startDate} – {exp.endDate}</span>
              </div>
              <p className="italic mb-1">{exp.position}</p>
              <p className="text-sm whitespace-pre-wrap">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-bold uppercase border-b border-black mb-2">Formation</h2>
        <div className="space-y-3">
          {educations.map(edu => (
            <div key={edu.id}>
              <div className="flex justify-between items-baseline font-bold">
                <h3>{edu.school}, {edu.location}</h3>
                <span>{edu.startDate} – {edu.endDate}</span>
              </div>
              <p>{edu.degree} en {edu.field}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold uppercase border-b border-black mb-2">Compétences & Langues</h2>
        <div className="grid grid-cols-1 gap-1">
          <p><span className="font-bold">Compétences:</span> {skills.map(s => s.name).join(', ')}</p>
        </div>
      </section>
    </div>
  );
};

export default ClassicTemplate;
