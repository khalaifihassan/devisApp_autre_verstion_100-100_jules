import React from 'react';
import type { CVData } from '../types/cv';

interface TemplateProps {
  data: CVData;
}

export const CreativeTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div id="cv-template" className="bg-white shadow-lg max-w-[21cm] min-h-[29.7cm] font-sans flex overflow-hidden">
      {/* Sidebar Accent */}
      <div className="w-24 bg-purple-600 flex flex-col items-center py-10 gap-8">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-purple-600 font-bold text-xl">
          {data.personalInfo.fullName.charAt(0)}
        </div>
      </div>

      <div className="flex-1 p-10 bg-slate-50">
        <header className="mb-10">
          <h1 className="text-5xl font-black text-slate-800 tracking-tighter uppercase">{data.personalInfo.fullName}</h1>
          <p className="text-2xl font-bold text-purple-600 mt-2">{data.personalInfo.jobTitle}</p>
          <div className="mt-6 grid grid-cols-2 gap-4 text-xs font-semibold text-slate-500 uppercase tracking-widest">
            <span>{data.personalInfo.email}</span>
            <span>{data.personalInfo.phone}</span>
            <span className="col-span-2">{data.personalInfo.address}</span>
          </div>
        </header>

        <div className="space-y-10">
          <section>
            <h2 className="text-sm font-black bg-purple-100 text-purple-700 px-3 py-1 inline-block mb-4 rounded">SUMMARY</h2>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">{data.personalInfo.summary}</p>
          </section>

          <section>
            <h2 className="text-sm font-black bg-purple-100 text-purple-700 px-3 py-1 inline-block mb-6 rounded">EXPERIENCE</h2>
            <div className="space-y-8">
              {data.experience.map((exp) => (
                <div key={exp.id} className="relative pl-6 border-l-2 border-purple-200">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 bg-purple-600 rounded-full border-4 border-white"></div>
                  <h3 className="text-lg font-bold text-slate-800 uppercase leading-none">{exp.position}</h3>
                  <p className="text-purple-600 font-bold text-sm mt-1">{exp.company} | {exp.startDate} - {exp.current ? 'NOW' : exp.endDate}</p>
                  <p className="text-slate-600 text-xs mt-3 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-2 gap-10">
            <section>
              <h2 className="text-sm font-black bg-purple-100 text-purple-700 px-3 py-1 inline-block mb-4 rounded">SKILLS</h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill) => (
                  <span key={skill.id} className="bg-white shadow-sm border border-slate-200 px-3 py-1 rounded-full text-[10px] font-black text-slate-700 uppercase">
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>
            <section>
              <h2 className="text-sm font-black bg-purple-100 text-purple-700 px-3 py-1 inline-block mb-4 rounded">EDUCATION</h2>
              <div className="space-y-4">
                {data.education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="text-xs font-bold text-slate-800 uppercase">{edu.degree}</h3>
                    <p className="text-[10px] text-slate-500 font-bold mt-1">{edu.school} | {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
