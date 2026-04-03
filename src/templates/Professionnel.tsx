import React from 'react';
import type { CVData } from '../types';
import { TemplateWrapper } from './TemplateWrapper';

export const Professionnel: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experiences, education, skills } = data;

  return (
    <TemplateWrapper>
      <div className="p-12 flex flex-col gap-8 h-full bg-slate-50">
        <header className="border-b-4 border-blue-900 pb-6">
          <h1 className="text-4xl font-extrabold text-blue-900 uppercase tracking-tight">{personalInfo.firstName} {personalInfo.lastName}</h1>
          <p className="text-xl font-semibold text-slate-600 mt-2 uppercase tracking-wide">{personalInfo.jobTitle}</p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
            <span>{personalInfo.email}</span>
            <span>{personalInfo.phone}</span>
            <span>{personalInfo.city}, {personalInfo.address}</span>
          </div>
        </header>

        <div className="grid grid-cols-3 gap-12 flex-1">
          <div className="col-span-2 flex flex-col gap-8">
            <section>
              <h2 className="text-lg font-bold text-blue-900 border-b border-slate-300 pb-1 mb-4 uppercase tracking-widest">Expériences Professionnelles</h2>
              <div className="flex flex-col gap-6">
                {experiences.map(exp => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-slate-800 text-lg">{exp.position}</h3>
                      <span className="text-sm font-bold text-slate-500">{exp.startDate} - {exp.current ? 'Présent' : exp.endDate}</span>
                    </div>
                    <div className="text-sm font-bold text-blue-800 mb-2">{exp.company} | {exp.city}</div>
                    <p className="text-sm text-slate-700 leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold text-blue-900 border-b border-slate-300 pb-1 mb-4 uppercase tracking-widest">Formation</h2>
              <div className="flex flex-col gap-4">
                {education.map(edu => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-slate-800">{edu.degree}</h3>
                      <span className="text-sm font-bold text-slate-500">{edu.startDate} - {edu.endDate}</span>
                    </div>
                    <div className="text-sm text-slate-600">{edu.school}, {edu.city}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="col-span-1 flex flex-col gap-8">
            <section>
              <h2 className="text-lg font-bold text-blue-900 border-b border-slate-300 pb-1 mb-4 uppercase tracking-widest">Résumé</h2>
              <p className="text-sm text-slate-700 leading-relaxed italic">"{personalInfo.summary}"</p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-blue-900 border-b border-slate-300 pb-1 mb-4 uppercase tracking-widest">Expertises</h2>
              <ul className="flex flex-col gap-2">
                {skills.map(skill => (
                  <li key={skill.id} className="text-sm text-slate-700 flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-900 rounded-full"></span>
                    {skill.name}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </TemplateWrapper>
  );
};
