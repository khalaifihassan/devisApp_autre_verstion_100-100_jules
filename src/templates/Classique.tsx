import React from 'react';
import type { CVData } from '../types';
import { TemplateWrapper } from './TemplateWrapper';

export const Classique: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experiences, education, skills } = data;

  return (
    <TemplateWrapper>
      <div className="p-16 h-full bg-white flex flex-col font-serif leading-normal text-black">
        <header className="border-b-2 border-black pb-4 mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">{personalInfo.firstName} {personalInfo.lastName}</h1>
          <div className="text-sm flex justify-center gap-4">
            <span>{personalInfo.address}, {personalInfo.city}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.email}</span>
          </div>
        </header>

        <section className="mb-8">
           <h2 className="text-lg font-bold border-b border-black uppercase mb-3">Expérience Professionnelle</h2>
           <div className="flex flex-col gap-6">
             {experiences.map(exp => (
               <div key={exp.id}>
                 <div className="flex justify-between font-bold">
                    <span>{exp.company}, {exp.city}</span>
                    <span>{exp.startDate} - {exp.current ? 'Présent' : exp.endDate}</span>
                 </div>
                 <div className="italic mb-2">{exp.position}</div>
                 <p className="text-sm whitespace-pre-line">{exp.description}</p>
               </div>
             ))}
           </div>
        </section>

        <section className="mb-8">
           <h2 className="text-lg font-bold border-b border-black uppercase mb-3">Formation</h2>
           <div className="flex flex-col gap-4">
             {education.map(edu => (
               <div key={edu.id}>
                 <div className="flex justify-between font-bold">
                    <span>{edu.school}, {edu.city}</span>
                    <span>{edu.startDate} - {edu.endDate}</span>
                 </div>
                 <div>{edu.degree} {edu.field && `en ${edu.field}`}</div>
               </div>
             ))}
           </div>
        </section>

        <section>
           <h2 className="text-lg font-bold border-b border-black uppercase mb-3">Compétences</h2>
           <div className="text-sm">
             <strong>Compétences techniques : </strong>
             {skills.map((s, i) => (
               <span key={s.id}>{s.name}{i < skills.length - 1 ? ', ' : ''}</span>
             ))}
           </div>
        </section>

        {personalInfo.summary && (
          <section className="mt-auto pt-8">
             <h2 className="text-lg font-bold border-b border-black uppercase mb-3">Résumé</h2>
             <p className="text-sm italic">{personalInfo.summary}</p>
          </section>
        )}
      </div>
    </TemplateWrapper>
  );
};
