import React from 'react';
import type { CVData } from '../types';
import { TemplateWrapper } from './TemplateWrapper';

export const Minimaliste: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experiences, education, skills } = data;

  return (
    <TemplateWrapper>
      <div className="p-16 flex flex-col gap-12 h-full bg-white font-serif">
        <header className="text-center">
          <h1 className="text-3xl font-light tracking-widest text-gray-900 uppercase">{personalInfo.firstName} {personalInfo.lastName}</h1>
          <div className="mt-4 flex justify-center gap-4 text-xs text-gray-500 uppercase tracking-widest">
            <span>{personalInfo.email}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.city}</span>
          </div>
        </header>

        <section>
          <p className="text-sm text-gray-600 leading-relaxed text-center max-w-2xl mx-auto italic">{personalInfo.summary}</p>
        </section>

        <section>
          <h2 className="text-xs font-bold text-gray-900 uppercase tracking-[0.3em] border-b border-gray-100 pb-4 mb-8 text-center">Expérience</h2>
          <div className="flex flex-col gap-10">
            {experiences.map(exp => (
              <div key={exp.id} className="grid grid-cols-4 gap-8">
                <div className="col-span-1 text-right text-xs font-bold text-gray-400 uppercase tracking-widest">
                  {exp.startDate} — {exp.current ? 'Pres' : exp.endDate}
                </div>
                <div className="col-span-3">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">{exp.position}</h3>
                  <div className="text-xs text-gray-500 mt-1 mb-3">{exp.company}, {exp.city}</div>
                  <p className="text-sm text-gray-600 leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold text-gray-900 uppercase tracking-[0.3em] border-b border-gray-100 pb-4 mb-8 text-center">Éducation</h2>
          <div className="flex flex-col gap-8">
            {education.map(edu => (
              <div key={edu.id} className="grid grid-cols-4 gap-8">
                <div className="col-span-1 text-right text-xs font-bold text-gray-400 uppercase tracking-widest">
                  {edu.startDate} — {edu.endDate}
                </div>
                <div className="col-span-3">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">{edu.degree}</h3>
                  <div className="text-xs text-gray-500 mt-1">{edu.school}, {edu.city}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold text-gray-900 uppercase tracking-[0.3em] border-b border-gray-100 pb-4 mb-8 text-center">Compétences</h2>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {skills.map(skill => (
              <span key={skill.id} className="text-xs font-medium text-gray-600 uppercase tracking-widest">{skill.name}</span>
            ))}
          </div>
        </section>
      </div>
    </TemplateWrapper>
  );
};
