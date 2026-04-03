import React from 'react';
import type { CVData } from '../types';
import { TemplateWrapper } from './TemplateWrapper';

export const Creatif: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experiences, education, skills } = data;

  return (
    <TemplateWrapper>
      <div className="flex h-full font-sans">
        {/* Left Accent */}
        <div className="w-16 bg-purple-600"></div>

        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="bg-slate-900 text-white p-12 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500 opacity-20 -mr-20 -mt-20 rounded-full"></div>
             <h1 className="text-5xl font-black italic tracking-tighter relative z-10">{personalInfo.firstName} <br/> <span className="text-purple-400">{personalInfo.lastName}</span></h1>
             <p className="text-xl font-medium mt-4 tracking-widest uppercase opacity-80">{personalInfo.jobTitle}</p>

             <div className="mt-8 flex gap-8 text-sm opacity-60">
               <span>{personalInfo.email}</span>
               <span>{personalInfo.phone}</span>
               <span>{personalInfo.city}</span>
             </div>
          </header>

          <div className="flex-1 grid grid-cols-5 bg-white">
            {/* Main */}
            <div className="col-span-3 p-12 border-r border-slate-100">
               <section className="mb-12">
                 <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3 italic">
                   <span className="w-8 h-1 bg-purple-600"></span>Expérience
                 </h2>
                 <div className="flex flex-col gap-10">
                   {experiences.map(exp => (
                     <div key={exp.id} className="relative pl-6 border-l-2 border-slate-100">
                       <div className="absolute -left-1.5 top-2 w-3 h-3 rounded-full bg-purple-600"></div>
                       <h3 className="font-bold text-slate-800 text-lg">{exp.position}</h3>
                       <div className="text-purple-600 font-bold text-xs uppercase mb-3">{exp.company} | {exp.startDate} - {exp.current ? 'Maintenant' : exp.endDate}</div>
                       <p className="text-sm text-slate-600">{exp.description}</p>
                     </div>
                   ))}
                 </div>
               </section>

               <section>
                 <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3 italic">
                   <span className="w-8 h-1 bg-purple-600"></span>Formation
                 </h2>
                 <div className="flex flex-col gap-8">
                   {education.map(edu => (
                     <div key={edu.id}>
                       <h3 className="font-bold text-slate-800">{edu.degree}</h3>
                       <div className="text-slate-400 text-xs font-bold uppercase">{edu.school} | {edu.startDate} - {edu.endDate}</div>
                     </div>
                   ))}
                 </div>
               </section>
            </div>

            {/* Side */}
            <div className="col-span-2 p-12 bg-slate-50">
               <section className="mb-12">
                 <h2 className="text-lg font-black text-slate-900 mb-6 uppercase tracking-widest italic underline decoration-purple-500 decoration-4 underline-offset-8">A Propos</h2>
                 <p className="text-sm text-slate-600 leading-relaxed">{personalInfo.summary}</p>
               </section>

               <section>
                 <h2 className="text-lg font-black text-slate-900 mb-6 uppercase tracking-widest italic underline decoration-purple-500 decoration-4 underline-offset-8">Skills</h2>
                 <div className="flex flex-wrap gap-2">
                   {skills.map(skill => (
                     <span key={skill.id} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600">
                       {skill.name}
                     </span>
                   ))}
                 </div>
               </section>
            </div>
          </div>
        </div>
      </div>
    </TemplateWrapper>
  );
};
