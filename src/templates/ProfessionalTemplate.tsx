import React from 'react';
import type { CVData } from '../types';

interface Props {
  data: CVData;
}

const ProfessionalTemplate: React.FC<Props> = ({ data }) => {
  const { personalInfo, experiences, education, skills, languages } = data;

  return (
    <div id="cv-preview" className="bg-white shadow-none p-12 w-[210mm] min-h-[297mm] mx-auto text-slate-800 font-serif">
      <div className="flex flex-col items-center text-center border-b-2 border-slate-900 pb-8 mb-8">
        <h1 className="text-4xl font-bold text-slate-900 tracking-wide uppercase">{personalInfo.fullName || 'NOM PRÉNOM'}</h1>
        <p className="text-xl text-slate-700 mt-2 font-medium">{personalInfo.jobTitle || 'TITRE DU POSTE'}</p>
        <div className="flex gap-4 mt-4 text-sm text-slate-600 italic">
          <span>{personalInfo.email}</span>
          <span>•</span>
          <span>{personalInfo.phone}</span>
          <span>•</span>
          <span>{personalInfo.address}</span>
        </div>
      </div>

      <div className="space-y-8">
        {personalInfo.summary && (
          <section>
            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-300 mb-2">PROFIL PROFESSIONNEL</h2>
            <p className="text-slate-700 leading-relaxed text-justify">{personalInfo.summary}</p>
          </section>
        )}

        <section>
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-300 mb-4">EXPÉRIENCE PROFESSIONNELLE</h2>
          <div className="space-y-6">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{exp.position}</span>
                  <span>{exp.startDate} — {exp.current ? 'Présent' : exp.endDate}</span>
                </div>
                <div className="text-slate-700 font-medium">{exp.company}</div>
                <p className="mt-2 text-slate-600 text-sm whitespace-pre-line leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-300 mb-4">FORMATION</h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{edu.degree}</span>
                  <span>{edu.startDate} — {edu.endDate}</span>
                </div>
                <div className="text-slate-700">{edu.school}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-8">
          <section>
            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-300 mb-3">COMPÉTENCES</h2>
            <ul className="list-disc list-inside text-slate-700 grid grid-cols-1 gap-1">
              {skills.map((skill) => (
                <li key={skill.id} className="text-sm">{skill.name}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-300 mb-3">LANGUES</h2>
            <div className="space-y-1">
              {languages.map((lang) => (
                <div key={lang.id} className="flex justify-between text-sm text-slate-700">
                  <span className="font-medium">{lang.name}</span>
                  <span>{lang.level}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalTemplate;
