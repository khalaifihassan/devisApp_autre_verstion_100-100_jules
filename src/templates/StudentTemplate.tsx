import React from 'react';
import type { CVData } from '../types';

interface Props {
  data: CVData;
}

const StudentTemplate: React.FC<Props> = ({ data }) => {
  const { personalInfo, experiences, education, skills, languages } = data;

  return (
    <div id="cv-preview" className="bg-white p-8 w-[210mm] min-h-[297mm] mx-auto text-gray-800 font-sans border-t-[12px] border-emerald-500">
      <header className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-4xl font-extrabold text-emerald-600">{personalInfo.fullName || 'Prénom Nom'}</h1>
          <p className="text-xl text-gray-500 font-medium">{personalInfo.jobTitle || 'Étudiant'}</p>
        </div>
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-sm space-y-1">
          <p className="flex items-center gap-2"><span className="font-bold text-emerald-600">@</span> {personalInfo.email}</p>
          <p className="flex items-center gap-2"><span className="font-bold text-emerald-600">#</span> {personalInfo.phone}</p>
          <p className="flex items-center gap-2"><span className="font-bold text-emerald-600">L</span> {personalInfo.address}</p>
        </div>
      </header>

      <div className="space-y-8">
        <section>
          <h2 className="text-lg font-black text-emerald-700 uppercase tracking-widest border-l-4 border-emerald-500 pl-3 mb-4">Objectif</h2>
          <p className="text-gray-600 leading-relaxed">{personalInfo.summary || 'En recherche d\'un stage ou d\'une alternance...'}</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-emerald-700 uppercase tracking-widest border-l-4 border-emerald-500 pl-3 mb-4">Formation</h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id} className="group">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-md font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">{edu.degree}</h3>
                  <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2 py-1 rounded">{edu.startDate} - {edu.endDate}</span>
                </div>
                <p className="text-emerald-600 font-medium text-sm">{edu.school}</p>
                <p className="text-sm text-gray-500 mt-1 italic">{edu.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-black text-emerald-700 uppercase tracking-widest border-l-4 border-emerald-500 pl-3 mb-4">Projets & Expériences</h2>
          <div className="grid grid-cols-1 gap-6">
            {experiences.length > 0 ? experiences.map((exp) => (
              <div key={exp.id} className="border-b border-gray-100 pb-4 last:border-0">
                <div className="flex justify-between font-bold">
                  <span>{exp.position}</span>
                  <span className="text-gray-400 text-sm font-normal">{exp.startDate} - {exp.current ? 'Présent' : exp.endDate}</span>
                </div>
                <div className="text-emerald-600 text-sm mb-2">{exp.company}</div>
                <p className="text-sm text-gray-600 whitespace-pre-line">{exp.description}</p>
              </div>
            )) : (
              <p className="text-gray-400 italic text-sm">Ajoutez vos stages, jobs d'été ou projets associatifs.</p>
            )}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-10">
          <section>
            <h2 className="text-lg font-black text-emerald-700 uppercase tracking-widest border-l-4 border-emerald-500 pl-3 mb-4">Compétences</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill.id} className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs font-bold uppercase tracking-tight">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-black text-emerald-700 uppercase tracking-widest border-l-4 border-emerald-500 pl-3 mb-4">Langues</h2>
            <div className="space-y-2">
              {languages.map((lang) => (
                <div key={lang.id} className="flex flex-col">
                  <span className="text-sm font-bold text-gray-800">{lang.name}</span>
                  <span className="text-xs text-emerald-600 uppercase font-bold">{lang.level}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default StudentTemplate;
