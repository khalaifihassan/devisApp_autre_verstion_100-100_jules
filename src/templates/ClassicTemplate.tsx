import React from 'react';
import type { CVData } from '../types';

interface Props {
  data: CVData;
}

const ClassicTemplate: React.FC<Props> = ({ data }) => {
  const { personalInfo, experiences, education, skills, languages } = data;

  return (
    <div id="cv-preview" className="bg-white p-16 w-[210mm] min-h-[297mm] mx-auto text-black font-serif border-[1px] border-gray-200">
      <header className="text-center mb-10">
        <h1 className="text-3xl font-bold uppercase tracking-widest mb-2 border-b-2 border-black inline-block px-4 pb-1">
          {personalInfo.fullName || 'NOM PRÉNOM'}
        </h1>
        <div className="text-sm space-x-2 mt-4 font-medium">
          <span>{personalInfo.address}</span>
          <span>|</span>
          <span>{personalInfo.phone}</span>
          <span>|</span>
          <span>{personalInfo.email}</span>
        </div>
      </header>

      <div className="space-y-8">
        {personalInfo.summary && (
          <section>
            <h2 className="text-md font-bold uppercase border-b border-black mb-3">Résumé Professionnel</h2>
            <p className="text-sm leading-relaxed">{personalInfo.summary}</p>
          </section>
        )}

        <section>
          <h2 className="text-md font-bold uppercase border-b border-black mb-4">Expérience Professionnelle</h2>
          <div className="space-y-6">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-sm font-bold">{exp.company} — {exp.position}</h3>
                  <span className="text-xs italic font-medium">{exp.startDate} - {exp.current ? 'Présent' : exp.endDate}</span>
                </div>
                <p className="text-xs text-justify leading-normal whitespace-pre-line">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-md font-bold uppercase border-b border-black mb-4">Formation Académique</h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-sm font-bold">{edu.school}</h3>
                  <span className="text-xs italic font-medium">{edu.startDate} - {edu.endDate}</span>
                </div>
                <p className="text-xs italic">{edu.degree}</p>
                {edu.description && <p className="text-xs mt-1">{edu.description}</p>}
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-12">
          <section>
            <h2 className="text-md font-bold uppercase border-b border-black mb-3">Compétences</h2>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {skills.map((skill) => (
                <span key={skill.id} className="text-xs font-medium">• {skill.name}</span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-md font-bold uppercase border-b border-black mb-3">Langues</h2>
            <div className="space-y-1">
              {languages.map((lang) => (
                <div key={lang.id} className="flex justify-between text-xs">
                  <span className="font-medium">{lang.name}</span>
                  <span className="italic">{lang.level}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ClassicTemplate;
