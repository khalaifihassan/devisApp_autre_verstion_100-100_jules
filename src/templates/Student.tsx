import React from 'react';
import type { CVData } from '../types/cv';

interface TemplateProps {
  data: CVData;
}

export const StudentTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div id="cv-template" className="bg-white p-8 shadow-lg max-w-[21cm] min-h-[29.7cm] font-sans">
      <div className="border-4 border-green-600 p-6">
        <header className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-4xl font-black text-gray-900">{data.personalInfo.fullName}</h1>
            <p className="text-xl font-bold text-green-600 mt-1">{data.personalInfo.jobTitle}</p>
          </div>
          <div className="text-right text-xs font-bold text-gray-600 uppercase tracking-tighter">
            <p>{data.personalInfo.email}</p>
            <p>{data.personalInfo.phone}</p>
            <p>{data.personalInfo.address}</p>
          </div>
        </header>

        <div className="space-y-8">
          <section>
            <h2 className="text-lg font-black bg-green-600 text-white px-2 py-0.5 inline-block mb-4">À PROPOS DE MOI</h2>
            <p className="text-gray-700 text-sm leading-snug">{data.personalInfo.summary}</p>
          </section>

          <section>
            <h2 className="text-lg font-black bg-green-600 text-white px-2 py-0.5 inline-block mb-4">FORMATION</h2>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div key={edu.id} className="border-l-2 border-green-200 pl-4">
                  <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                  <p className="text-sm font-semibold text-green-700">{edu.school}</p>
                  <p className="text-xs text-gray-500 font-bold">{edu.startDate} - {edu.endDate}</p>
                  {edu.description && <p className="text-xs text-gray-600 mt-1 italic">{edu.description}</p>}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-black bg-green-600 text-white px-2 py-0.5 inline-block mb-4">EXPÉRIENCES & STAGES</h2>
            <div className="space-y-4">
              {data.experience.map((exp) => (
                <div key={exp.id} className="border-l-2 border-green-200 pl-4">
                  <h3 className="font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-sm font-semibold text-green-700">{exp.company}</p>
                  <p className="text-xs text-gray-500 font-bold">{exp.startDate} - {exp.current ? 'Présent' : exp.endDate}</p>
                  <p className="text-xs text-gray-700 mt-1">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-2 gap-8">
            <section>
              <h2 className="text-lg font-black bg-green-600 text-white px-2 py-0.5 inline-block mb-4">COMPÉTENCES</h2>
              <ul className="list-square list-inside text-sm text-gray-700 space-y-1">
                {data.skills.map((skill) => (
                  <li key={skill.id} className="font-medium">• {skill.name}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="text-lg font-black bg-green-600 text-white px-2 py-0.5 inline-block mb-4">LANGUES</h2>
              <div className="space-y-1">
                {data.languages.map((lang) => (
                  <p key={lang.id} className="text-sm">
                    <span className="font-bold">{lang.name}</span> : <span className="text-gray-600 font-bold italic">{lang.level}</span>
                  </p>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
