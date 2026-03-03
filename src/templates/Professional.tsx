import React from 'react';
import type { CVData } from '../types/cv';

interface TemplateProps {
  data: CVData;
}

export const ProfessionalTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div id="cv-template" className="bg-white p-0 shadow-lg max-w-[21cm] min-h-[29.7cm] font-serif flex flex-col">
      <div className="bg-slate-800 text-white p-10 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{data.personalInfo.fullName}</h1>
          <p className="text-xl text-slate-300 mt-2">{data.personalInfo.jobTitle}</p>
        </div>
        <div className="text-right text-sm space-y-1">
          <p>{data.personalInfo.email}</p>
          <p>{data.personalInfo.phone}</p>
          <p>{data.personalInfo.address}</p>
        </div>
      </div>

      <div className="p-10 grid grid-cols-1 gap-10">
        <section>
          <h2 className="text-xl font-bold text-slate-800 border-b-2 border-slate-800 mb-4 pb-1">Résumé</h2>
          <p className="text-gray-700 leading-relaxed italic">{data.personalInfo.summary}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-800 border-b-2 border-slate-800 mb-6 pb-1">Expérience Professionnelle</h2>
          <div className="space-y-8">
            {data.experience.map((exp) => (
              <div key={exp.id} className="grid grid-cols-4 gap-4">
                <div className="text-slate-500 font-medium">
                  {exp.startDate} - {exp.current ? 'Présent' : exp.endDate}
                </div>
                <div className="col-span-3">
                  <h3 className="text-lg font-bold text-slate-900">{exp.position}</h3>
                  <p className="text-slate-700 font-semibold mb-2">{exp.company}, {exp.location}</p>
                  <p className="text-gray-600 text-sm whitespace-pre-line">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-10">
          <section>
            <h2 className="text-xl font-bold text-slate-800 border-b-2 border-slate-800 mb-4 pb-1">Formation</h2>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="font-bold text-slate-900">{edu.degree}</h3>
                  <p className="text-slate-700 text-sm">{edu.school}</p>
                  <p className="text-slate-500 text-xs">{edu.startDate} - {edu.endDate}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-800 border-b-2 border-slate-800 mb-4 pb-1">Compétences</h2>
            <div className="grid grid-cols-2 gap-y-2 text-sm">
              {data.skills.map((skill) => (
                <div key={skill.id} className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
