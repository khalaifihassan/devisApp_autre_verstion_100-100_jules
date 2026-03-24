import React from 'react';
import type { CVData } from '../types/cv';

const Etudiant: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experiences, educations, skills, settings } = data;

  return (
    <div className="h-full flex flex-col font-sans bg-white" style={{ fontSize: settings.fontSize }}>
      <header className="p-12 bg-white flex justify-between items-center border-b-8" style={{ borderColor: settings.primaryColor }}>
        <div className="space-y-4 max-w-2/3">
          <h1 className="text-4xl font-black uppercase text-gray-900 leading-none tracking-tighter">{personalInfo.firstName} <span style={{ color: settings.primaryColor }}>{personalInfo.lastName}</span></h1>
          <p className="text-xl font-bold text-gray-700 italic opacity-80 uppercase tracking-widest leading-none">{personalInfo.jobTitle}</p>
        </div>
        <div className="text-right text-xs font-bold text-gray-500 uppercase tracking-widest space-y-2">
          {personalInfo.email && <div className="flex items-center justify-end gap-2"><span>E:</span> {personalInfo.email}</div>}
          {personalInfo.phone && <div className="flex items-center justify-end gap-2"><span>T:</span> {personalInfo.phone}</div>}
          {personalInfo.address && <div className="flex items-center justify-end gap-2"><span>A:</span> {personalInfo.address}</div>}
        </div>
      </header>

      <main className="flex-1 grid grid-cols-12 gap-0 overflow-hidden">
        <aside className="col-span-4 bg-gray-50 p-12 space-y-12 border-r border-gray-100">
          <section className="space-y-6">
            <h2 className="text-sm font-black uppercase tracking-widest px-3 py-1 bg-gray-900 text-white inline-block">Profil</h2>
            <p className="text-sm leading-relaxed text-gray-700 italic font-medium">"{personalInfo.summary}"</p>
          </section>

          <section className="space-y-8">
            <h2 className="text-sm font-black uppercase tracking-widest px-3 py-1 bg-gray-900 text-white inline-block">Éducation</h2>
            <div className="space-y-8">
              {educations.map((edu) => (
                <div key={edu.id} className="space-y-2 border-l-2 pl-4" style={{ borderColor: settings.primaryColor }}>
                  <div className="font-black text-gray-900 leading-tight">{edu.degree}</div>
                  <div className="text-xs font-bold text-gray-500">{edu.school}</div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">{edu.startDate} – {edu.endDate}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-8">
            <h2 className="text-sm font-black uppercase tracking-widest px-3 py-1 bg-gray-900 text-white inline-block">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill.id} className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-white border border-gray-200 text-gray-700">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        </aside>

        <section className="col-span-8 p-12 space-y-12">
          <h2 className="text-sm font-black uppercase tracking-widest px-3 py-1 bg-gray-900 text-white inline-block mb-4">Expériences</h2>
          <div className="space-y-10">
            {experiences.map((exp) => (
              <div key={exp.id} className="grid grid-cols-4 gap-4">
                <div className="col-span-1 text-[10px] font-black uppercase tracking-widest text-gray-400 mt-1">
                  {exp.startDate} – {exp.current ? 'PRESENT' : exp.endDate}
                </div>
                <div className="col-span-3 space-y-3">
                  <div className="font-black text-lg text-gray-900 leading-tight">{exp.position}</div>
                  <div className="text-xs font-bold uppercase tracking-widest opacity-70" style={{ color: settings.primaryColor }}>{exp.company} // {exp.location}</div>
                  <p className="text-sm text-gray-700 whitespace-pre-line text-justify leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Etudiant;
