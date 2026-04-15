import React from 'react';
import type { TemplateProps } from '../TemplateWrapper';

const ClassicTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, educations, skills } = data;

  return (
    <div className="p-14 text-[#1a1a1a] leading-normal font-serif">
      <header className="text-center mb-10 border-b-2 border-black pb-6">
        <h1 className="text-4xl font-bold mb-2 tracking-tight">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        <div className="text-sm space-x-2">
          <span>{personalInfo.address}</span>
          <span>|</span>
          <span>{personalInfo.phone}</span>
          <span>|</span>
          <span>{personalInfo.email}</span>
        </div>
      </header>

      <section className="mb-8">
        <h2 className="text-sm font-bold uppercase border-b border-black mb-3">Résumé</h2>
        <p className="text-sm italic">{personalInfo.summary}</p>
      </section>

      <section className="mb-8">
        <h2 className="text-sm font-bold uppercase border-b border-black mb-4">Expérience Professionnelle</h2>
        <div className="space-y-6">
          {experiences.map(exp => (
            <div key={exp.id}>
              <div className="flex justify-between font-bold text-sm">
                <h3>{exp.company}</h3>
                <span>{exp.startDate} – {exp.current ? 'Présent' : exp.endDate}</span>
              </div>
              <div className="italic text-sm mb-2">{exp.position}</div>
              <p className="text-sm whitespace-pre-line text-justify">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-sm font-bold uppercase border-b border-black mb-4">Formation</h2>
        <div className="space-y-4">
          {educations.map(edu => (
            <div key={edu.id} className="flex justify-between items-baseline text-sm">
              <div>
                <span className="font-bold">{edu.school}</span>, {edu.degree}
              </div>
              <span className="font-bold">{edu.endDate}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-sm font-bold uppercase border-b border-black mb-3">Compétences & Informations</h2>
        <p className="text-sm">
          <span className="font-bold">Compétences : </span>
          {skills.map(s => s.name).join(', ')}
        </p>
      </section>
    </div>
  );
};

export default ClassicTemplate;
