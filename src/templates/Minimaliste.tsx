import React from 'react';
import type { CVData } from '../types/cv';

const Minimaliste: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experiences, educations, skills, settings } = data;

  return (
    <div className="h-full flex flex-col font-mono text-gray-900 bg-white" style={{ fontSize: settings.fontSize }}>
      <header className="p-16 border-b border-gray-100 space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">{personalInfo.firstName} {personalInfo.lastName}</h1>
        <p className="text-xl font-medium" style={{ color: settings.primaryColor }}>{personalInfo.jobTitle}</p>
        <div className="grid grid-cols-2 gap-4 text-xs text-gray-500 font-sans mt-4">
          {personalInfo.email && <div className="flex items-center gap-2"><span>E:</span> {personalInfo.email}</div>}
          {personalInfo.phone && <div className="flex items-center gap-2"><span>T:</span> {personalInfo.phone}</div>}
          {personalInfo.address && <div className="flex items-center gap-2"><span>A:</span> {personalInfo.address}</div>}
        </div>
      </header>

      <main className="flex-1 p-16 space-y-16">
        <section className="grid grid-cols-3 gap-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">Profile</h2>
          <div className="col-span-2 text-sm leading-relaxed text-gray-700">{personalInfo.summary}</div>
        </section>

        <section className="grid grid-cols-3 gap-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">Experience</h2>
          <div className="col-span-2 space-y-10">
            {experiences.map((exp) => (
              <div key={exp.id} className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-lg">{exp.company}</span>
                  <span className="text-xs font-medium text-gray-400">{exp.startDate} – {exp.current ? 'PRESENT' : exp.endDate}</span>
                </div>
                <div className="text-sm font-bold uppercase tracking-widest opacity-80" style={{ color: settings.primaryColor }}>{exp.position}</div>
                <p className="text-sm text-gray-600 whitespace-pre-line text-justify leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-3 gap-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">Education</h2>
          <div className="col-span-2 space-y-8">
            {educations.map((edu) => (
              <div key={edu.id} className="space-y-2">
                <div className="flex justify-between items-baseline font-bold">
                  <span>{edu.degree}</span>
                  <span className="text-xs font-medium text-gray-400">{edu.startDate} – {edu.endDate}</span>
                </div>
                <div className="text-sm text-gray-600 italic font-sans">{edu.school}, {edu.location}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-3 gap-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">Skills</h2>
          <div className="col-span-2 flex flex-wrap gap-x-8 gap-y-4">
            {skills.map((skill) => (
              <div key={skill.id} className="text-sm font-bold border-b-2" style={{ borderColor: settings.primaryColor }}>
                {skill.name}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Minimaliste;
