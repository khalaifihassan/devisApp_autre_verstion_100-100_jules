import React from 'react';
import type { CVData } from '../types/cv';

const Classique: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experiences, educations, skills, settings } = data;

  return (
    <div className="h-full flex flex-col font-serif bg-white text-gray-900 overflow-hidden" style={{ fontSize: settings.fontSize }}>
      <header className="p-12 text-center border-b border-gray-400 space-y-4">
        <h1 className="text-4xl font-black uppercase tracking-widest text-gray-900 border-double border-b-4 inline-block pb-2 border-gray-900">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        <p className="text-xl font-bold italic opacity-80">{personalInfo.jobTitle}</p>
        <div className="flex justify-center gap-6 text-xs font-bold text-gray-600 uppercase tracking-widest font-sans pt-2">
          {personalInfo.email && <div className="flex items-center gap-2">✉ {personalInfo.email}</div>}
          {personalInfo.phone && <div className="flex items-center gap-2">✆ {personalInfo.phone}</div>}
          {personalInfo.address && <div className="flex items-center gap-2">⚲ {personalInfo.address}</div>}
        </div>
      </header>

      <main className="flex-1 p-12 space-y-12 overflow-y-auto">
        <section className="space-y-6">
          <h2 className="text-lg font-black uppercase tracking-widest text-gray-900 border-b border-gray-400 pb-1 mb-4">Profil Personnel</h2>
          <p className="text-sm leading-relaxed text-gray-800 text-justify font-serif italic italic font-medium">"{personalInfo.summary}"</p>
        </section>

        <section className="space-y-10">
          <h2 className="text-lg font-black uppercase tracking-widest text-gray-900 border-b border-gray-400 pb-1 mb-6">Parcours Professionnel</h2>
          <div className="space-y-10">
            {experiences.map((exp) => (
              <div key={exp.id} className="grid grid-cols-12 gap-8">
                <div className="col-span-3 text-xs font-black uppercase tracking-widest text-gray-500 pt-1">
                  {exp.startDate} – {exp.current ? 'PRESENT' : exp.endDate}
                </div>
                <div className="col-span-9 space-y-3">
                  <div className="font-black text-xl text-gray-900 leading-tight border-b border-gray-100 pb-1">{exp.position}</div>
                  <div className="text-sm font-bold uppercase tracking-widest text-gray-600 italic">{exp.company} // {exp.location}</div>
                  <p className="text-sm text-gray-800 whitespace-pre-line text-justify leading-relaxed font-serif opacity-90">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-12">
          <section className="space-y-8">
            <h2 className="text-lg font-black uppercase tracking-widest text-gray-900 border-b border-gray-400 pb-1 mb-6">Formations Académiques</h2>
            <div className="space-y-8">
              {educations.map((edu) => (
                <div key={edu.id} className="space-y-2 border-l-2 border-gray-200 pl-4">
                  <div className="font-black text-gray-900 text-sm leading-tight uppercase">{edu.degree}</div>
                  <div className="text-xs font-bold text-gray-500 italic uppercase tracking-widest">{edu.school}</div>
                  <div className="text-[10px] font-black text-gray-400 uppercase">{edu.startDate} – {edu.endDate}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-8">
            <h2 className="text-lg font-black uppercase tracking-widest text-gray-900 border-b border-gray-400 pb-1 mb-6">Expertises & Langues</h2>
            <div className="space-y-4">
              {skills.map((skill) => (
                <div key={skill.id} className="text-xs font-black uppercase tracking-widest text-gray-700 flex justify-between border-b border-gray-50 pb-1">
                  <span>{skill.name}</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <div key={lvl} className={`h-1.5 w-4 rounded-full ${lvl <= skill.level ? 'bg-gray-800' : 'bg-gray-200'}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Classique;
