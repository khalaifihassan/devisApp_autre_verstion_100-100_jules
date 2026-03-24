import React from 'react';
import type { CVData } from '../types/cv';

const Moderne: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experiences, educations, skills, settings } = data;

  return (
    <div className="h-full flex flex-col font-sans" style={{ fontSize: settings.fontSize }}>
      <header className="p-10 text-white" style={{ backgroundColor: settings.primaryColor }}>
        <h1 className="text-4xl font-bold uppercase tracking-wider">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        <p className="text-xl mt-2 opacity-90">{personalInfo.jobTitle}</p>
        <div className="flex flex-wrap gap-4 mt-6 text-sm opacity-80">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.address && <span>{personalInfo.address}</span>}
        </div>
      </header>

      <main className="flex-1 flex p-10 gap-10">
        <div className="flex-[2] space-y-8">
          <section>
            <h2 className="text-xl font-bold border-b-2 mb-4 pb-1" style={{ borderColor: settings.primaryColor, color: settings.primaryColor }}>Profil</h2>
            <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold border-b-2 mb-4 pb-1" style={{ borderColor: settings.primaryColor, color: settings.primaryColor }}>Expériences</h2>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between font-bold">
                    <span>{exp.position}</span>
                    <span>{exp.startDate} - {exp.current ? 'Présent' : exp.endDate}</span>
                  </div>
                  <div className="text-gray-600 italic mb-2">{exp.company}, {exp.location}</div>
                  <p className="text-gray-700 whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="flex-1 space-y-8">
          <section>
            <h2 className="text-xl font-bold border-b-2 mb-4 pb-1" style={{ borderColor: settings.primaryColor, color: settings.primaryColor }}>Formation</h2>
            <div className="space-y-4">
              {educations.map((edu) => (
                <div key={edu.id}>
                  <div className="font-bold">{edu.degree}</div>
                  <div className="text-sm text-gray-600">{edu.school}</div>
                  <div className="text-xs text-gray-500">{edu.startDate} - {edu.endDate}</div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold border-b-2 mb-4 pb-1" style={{ borderColor: settings.primaryColor, color: settings.primaryColor }}>Compétences</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill.id} className="bg-gray-100 px-3 py-1 rounded text-sm text-gray-700">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Moderne;
