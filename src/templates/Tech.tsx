import React from 'react';
import type { CVData } from '../types/cv';

const Tech: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experiences, educations, skills, theme } = data;

  return (
    <div className="h-full bg-[#1e1e1e] text-gray-300 font-mono text-xs flex flex-col">
      <header className="p-8 border-b border-gray-700 bg-[#252526]">
        <div className="text-blue-400 mb-2">{'// Personal Information'}</div>
        <h1 className="text-2xl font-bold text-white mb-1">{personalInfo.firstName}_{personalInfo.lastName}()</h1>
        <p className="text-emerald-400 text-sm">{personalInfo.title}</p>
        <div className="mt-4 grid grid-cols-2 gap-2 text-[10px]">
           <div><span className="text-purple-400">const</span> email = <span className="text-orange-300">"{personalInfo.email}"</span>;</div>
           <div><span className="text-purple-400">const</span> phone = <span className="text-orange-300">"{personalInfo.phone}"</span>;</div>
           <div className="col-span-2"><span className="text-purple-400">const</span> address = <span className="text-orange-300">"{personalInfo.address}"</span>;</div>
        </div>
      </header>

      <div className="flex-1 p-8 overflow-y-auto flex flex-col gap-8">
        <section>
           <div className="text-blue-400 mb-2">{'/* Summary */'}</div>
           <p className="leading-relaxed whitespace-pre-wrap">{personalInfo.summary}</p>
        </section>

        <section>
          <div className="text-blue-400 mb-4">{'/** @section Experience */'}</div>
          <div className="flex flex-col gap-6 border-l border-gray-700 pl-4 ml-2">
            {experiences.map(exp => (
              <div key={exp.id}>
                <h3 className="text-white font-bold text-sm">class {exp.position.replace(/\s+/g, '')} {'{'}</h3>
                <div className="pl-4 mt-1">
                  <p><span className="text-purple-400">at</span> = <span className="text-orange-300">"{exp.company}"</span>;</p>
                  <p><span className="text-purple-400">period</span> = <span className="text-orange-300">"{exp.startDate} - {exp.endDate || 'Present'}"</span>;</p>
                  <p className="mt-1 text-gray-500 whitespace-pre-wrap">{'//'} {exp.description}</p>
                </div>
                <div className="text-white">{'}'}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-8">
           <section>
             <div className="text-blue-400 mb-4">{'// Stack'}</div>
             <div className="flex flex-wrap gap-2">
               {skills.map(skill => (
                 <span key={skill.id} className="bg-gray-800 px-2 py-1 rounded border border-gray-700" style={{ borderColor: skill.level >= 4 ? theme.primaryColor : undefined }}>
                   {skill.name}
                 </span>
               ))}
             </div>
           </section>

           <section>
             <div className="text-blue-400 mb-4">{'// Education'}</div>
             <div className="flex flex-col gap-4">
               {educations.map(edu => (
                 <div key={edu.id}>
                   <div className="text-emerald-400">{edu.degree}</div>
                   <div className="text-[10px]">{edu.school}</div>
                   <div className="text-[9px] text-gray-500">{edu.startDate} - {edu.endDate || 'Present'}</div>
                 </div>
               ))}
             </div>
           </section>
        </div>
      </div>
      <footer className="p-4 bg-[#007acc] text-white text-[10px] flex justify-between">
         <span>UTF-8</span>
         <span>TypeScript / React</span>
      </footer>
    </div>
  );
};

export default Tech;
