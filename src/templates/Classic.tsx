import React from 'react';
import type { CVData } from '../types/cv';

interface TemplateProps {
  data: CVData;
}

export const ClassicTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div id="cv-template" className="bg-white p-12 shadow-lg max-w-[21cm] min-h-[29.7cm] font-serif text-[#333]">
      <header className="border-b-2 border-black pb-4 mb-8 text-center">
        <h1 className="text-3xl font-bold uppercase tracking-tight mb-2">{data.personalInfo.fullName}</h1>
        <div className="text-sm font-medium space-x-2">
          <span>{data.personalInfo.address}</span>
          <span>|</span>
          <span>{data.personalInfo.phone}</span>
          <span>|</span>
          <span>{data.personalInfo.email}</span>
        </div>
      </header>

      <div className="space-y-6">
        <section>
          <h2 className="text-lg font-bold uppercase border-b border-black mb-3">Objectif Professionnel</h2>
          <p className="text-sm leading-relaxed">{data.personalInfo.summary}</p>
        </section>

        <section>
          <h2 className="text-lg font-bold uppercase border-b border-black mb-4">Expériences Professionnelles</h2>
          <div className="space-y-6">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between font-bold text-sm">
                  <span>{exp.company.toUpperCase()}, {exp.location.toUpperCase()}</span>
                  <span>{exp.startDate} – {exp.current ? 'PRÉSENT' : exp.endDate}</span>
                </div>
                <div className="italic text-sm font-semibold mb-2">{exp.position}</div>
                <p className="text-sm leading-snug whitespace-pre-line">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold uppercase border-b border-black mb-4">Formation</h2>
          <div className="space-y-4">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between font-bold text-sm">
                  <span>{edu.school.toUpperCase()}</span>
                  <span>{edu.endDate}</span>
                </div>
                <div className="italic text-sm">{edu.degree} in {edu.field}</div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold uppercase border-b border-black mb-3">Compétences</h2>
          <p className="text-sm">
            <span className="font-bold">Informatique & Technique :</span> {data.skills.map(s => s.name).join(', ')}
          </p>
          {data.languages.length > 0 && (
            <p className="text-sm mt-1">
              <span className="font-bold">Langues :</span> {data.languages.map(l => `${l.name} (${l.level})`).join(', ')}
            </p>
          )}
        </section>
      </div>
    </div>
  );
};
