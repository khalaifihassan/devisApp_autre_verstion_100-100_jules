import React from 'react';
import type { CVData } from '../types/cv';

const Creatif: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experiences, educations, skills, settings } = data;

  return (
    <div className="h-full flex flex-col font-sans bg-gray-50 overflow-hidden" style={{ fontSize: settings.fontSize }}>
      <header className="h-64 relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 overflow-hidden shadow-2xl">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full mix-blend-overlay animate-pulse -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-300 rounded-full mix-blend-overlay translate-x-1/3 translate-y-1/3" />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-white px-8">
          <h1 className="text-5xl font-extrabold uppercase tracking-tighter drop-shadow-lg text-center">{personalInfo.firstName} <span className="text-yellow-400">{personalInfo.lastName}</span></h1>
          <p className="text-2xl font-light mt-4 tracking-widest uppercase opacity-90">{personalInfo.jobTitle}</p>
          <div className="mt-8 flex gap-6 text-sm font-medium bg-black/20 backdrop-blur-md px-6 py-2 rounded-full border border-white/20">
            {personalInfo.email && <span className="flex items-center gap-2">✉ {personalInfo.email}</span>}
            {personalInfo.phone && <span className="flex items-center gap-2">☏ {personalInfo.phone}</span>}
          </div>
        </div>
      </header>

      <main className="flex-1 p-16 grid grid-cols-12 gap-16 overflow-y-auto">
        <div className="col-span-8 space-y-16">
          <section className="space-y-6">
            <h2 className="text-2xl font-black uppercase italic tracking-tighter inline-block relative px-4 before:content-[''] before:absolute before:inset-0 before:bg-yellow-400 before:-z-10 before:skew-x-12">Mon Profil</h2>
            <p className="text-gray-700 leading-relaxed font-medium">{personalInfo.summary}</p>
          </section>

          <section className="space-y-12">
            <h2 className="text-2xl font-black uppercase italic tracking-tighter inline-block relative px-4 before:content-[''] before:absolute before:inset-0 before:bg-yellow-400 before:-z-10 before:skew-x-12">Expériences</h2>
            <div className="space-y-10">
              {experiences.map((exp) => (
                <div key={exp.id} className="group relative pl-8 border-l-4" style={{ borderColor: settings.primaryColor }}>
                  <div className="font-black text-xl text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">{exp.position}</div>
                  <div className="flex justify-between items-center text-sm font-bold text-gray-500 mb-4 italic uppercase tracking-wider">
                    <span>{exp.company} // {exp.location}</span>
                    <span className="bg-gray-200 px-3 py-1 rounded-sm text-black">{exp.startDate} – {exp.current ? 'PRESENT' : exp.endDate}</span>
                  </div>
                  <p className="text-gray-700 font-medium whitespace-pre-line leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="col-span-4 space-y-16">
          <section className="space-y-8">
            <h2 className="text-2xl font-black uppercase italic tracking-tighter inline-block relative px-4 before:content-[''] before:absolute before:inset-0 before:bg-yellow-400 before:-z-10 before:skew-x-12">Formations</h2>
            <div className="space-y-8">
              {educations.map((edu) => (
                <div key={edu.id} className="space-y-2">
                  <div className="font-black text-gray-900 leading-tight">{edu.degree}</div>
                  <div className="text-sm font-bold text-purple-600">{edu.school}</div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">{edu.startDate} – {edu.endDate}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-8">
            <h2 className="text-2xl font-black uppercase italic tracking-tighter inline-block relative px-4 before:content-[''] before:absolute before:inset-0 before:bg-yellow-400 before:-z-10 before:skew-x-12">Compétences</h2>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill) => (
                <div key={skill.id} className="space-y-2">
                  <div className="text-xs font-black uppercase tracking-widest text-gray-600">{skill.name}</div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <div key={lvl} className={`h-2 flex-1 rounded-sm ${lvl <= skill.level ? 'bg-purple-600' : 'bg-gray-200'}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </main>
    </div>
  );
};

export default Creatif;
