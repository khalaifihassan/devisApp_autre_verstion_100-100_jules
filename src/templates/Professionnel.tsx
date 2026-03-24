import React from 'react';
import type { CVData } from '../types/cv';

const Professionnel: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experiences, educations, skills, settings } = data;

  return (
    <div className="h-full flex flex-row font-serif" style={{ fontSize: settings.fontSize }}>
      <aside className="w-1/3 p-10 bg-gray-900 text-white space-y-10">
        <header className="space-y-4">
          <div className="h-32 w-32 bg-gray-700 rounded-full mx-auto" />
          <div className="text-center">
            <h1 className="text-2xl font-bold uppercase tracking-widest">{personalInfo.firstName} {personalInfo.lastName}</h1>
            <p className="text-sm mt-2 font-light opacity-80">{personalInfo.jobTitle}</p>
          </div>
        </header>

        <section className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-700 pb-2">Contact</h2>
          <div className="text-xs space-y-2 opacity-80">
            {personalInfo.email && <div className="flex items-center gap-2"><span>✉</span> {personalInfo.email}</div>}
            {personalInfo.phone && <div className="flex items-center gap-2"><span>✆</span> {personalInfo.phone}</div>}
            {personalInfo.address && <div className="flex items-center gap-2"><span>⚲</span> {personalInfo.address}</div>}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-700 pb-2">Compétences</h2>
          <div className="space-y-3">
            {skills.map((skill) => (
              <div key={skill.id} className="space-y-1">
                <div className="text-xs flex justify-between">
                  <span>{skill.name}</span>
                  <span>{skill.level}/5</span>
                </div>
                <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-white" style={{ width: `${(skill.level / 5) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </aside>

      <main className="flex-1 p-12 bg-white space-y-12">
        <section>
          <h2 className="text-lg font-bold uppercase tracking-widest border-b-2 mb-6 pb-2" style={{ borderColor: settings.primaryColor, color: settings.primaryColor }}>Résumé</h2>
          <p className="text-gray-700 text-justify leading-relaxed">{personalInfo.summary}</p>
        </section>

        <section>
          <h2 className="text-lg font-bold uppercase tracking-widest border-b-2 mb-6 pb-2" style={{ borderColor: settings.primaryColor, color: settings.primaryColor }}>Expériences</h2>
          <div className="space-y-8">
            {experiences.map((exp) => (
              <div key={exp.id} className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full" style={{ "--tw-before-bg": settings.primaryColor } as React.CSSProperties}>
                <div className="font-bold flex justify-between">
                  <span>{exp.position}</span>
                  <span className="text-sm font-normal text-gray-500 italic">{exp.startDate} — {exp.current ? 'Présent' : exp.endDate}</span>
                </div>
                <div className="text-sm text-gray-800 font-semibold mb-3">{exp.company}, {exp.location}</div>
                <p className="text-gray-700 text-sm whitespace-pre-line leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold uppercase tracking-widest border-b-2 mb-6 pb-2" style={{ borderColor: settings.primaryColor, color: settings.primaryColor }}>Éducation</h2>
          <div className="space-y-6">
            {educations.map((edu) => (
              <div key={edu.id}>
                <div className="font-bold text-gray-800">{edu.degree}</div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{edu.school}, {edu.location}</span>
                  <span>{edu.startDate} — {edu.endDate}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Professionnel;
