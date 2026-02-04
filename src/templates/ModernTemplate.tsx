import React from 'react';
import type { ResumeData } from '../types/resume';

export interface TemplateProps {
  data: ResumeData;
  color: string;
  font: string;
}

export const ModernTemplate: React.FC<TemplateProps> = ({ data, color, font }) => {
  return (
    <div style={{ fontFamily: font }} className="p-8 bg-white min-h-[1122px] w-[794px] shadow-lg mx-auto flex flex-col">
      <header className="border-b-4 pb-4 mb-6" style={{ borderColor: color }}>
        <h1 className="text-4xl font-bold uppercase tracking-wider">{data.personalInfo.firstName} {data.personalInfo.lastName}</h1>
        <p className="text-xl mt-1 text-gray-600">{data.personalInfo.jobTitle}</p>
        <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
          <span>{data.personalInfo.email}</span>
          <span>{data.personalInfo.phone}</span>
          <span>{data.personalInfo.city}, {data.personalInfo.country}</span>
        </div>
      </header>

      <div className="flex gap-8 flex-1">
        <main className="flex-[2] space-y-6">
          <section>
            <h2 className="text-lg font-bold mb-3 uppercase tracking-tight" style={{ color }}>Expériences</h2>
            <div className="space-y-4">
              {data.experiences.map((exp) => (
                <div key={exp.id}>
                  <h3 className="font-bold">{exp.position} @ {exp.company}</h3>
                  <p className="text-xs text-gray-500">{exp.startDate} - {exp.current ? 'Présent' : exp.endDate}</p>
                  <p className="text-sm mt-2 whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-3 uppercase tracking-tight" style={{ color }}>Formation</h2>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="font-bold">{edu.degree} - {edu.school}</h3>
                  <p className="text-xs text-gray-500">{edu.startDate} - {edu.current ? 'Présent' : edu.endDate}</p>
                </div>
              ))}
            </div>
          </section>
        </main>

        <aside className="flex-1 space-y-6">
          <section>
            <h2 className="text-lg font-bold mb-3 uppercase tracking-tight" style={{ color }}>Profil</h2>
            <p className="text-sm leading-relaxed">{data.personalInfo.summary}</p>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-3 uppercase tracking-tight" style={{ color }}>Compétences</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <span key={skill.id} className="px-2 py-1 bg-gray-100 text-xs rounded">{skill.name}</span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-3 uppercase tracking-tight" style={{ color }}>Langues</h2>
            <div className="space-y-1">
              {data.languages.map((lang) => (
                <div key={lang.id} className="text-sm flex justify-between">
                  <span>{lang.name}</span>
                  <span className="text-gray-500 italic">{lang.level}</span>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};
