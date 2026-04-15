import React from 'react';
import type { TemplateProps } from '../TemplateWrapper';

const MinimalistTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, educations, skills } = data;

  return (
    <div className="p-16 max-w-4xl mx-auto">
      <header className="mb-12">
        <h1 className="text-3xl font-light tracking-widest text-gray-900 mb-2">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        <p className="text-gray-500 tracking-widest uppercase text-xs">{personalInfo.jobTitle}</p>
        <div className="mt-4 flex gap-4 text-[10px] text-gray-400 uppercase tracking-widest">
          <span>{personalInfo.email}</span>
          <span>•</span>
          <span>{personalInfo.phone}</span>
          <span>•</span>
          <span>{personalInfo.address}</span>
        </div>
      </header>

      <section className="mb-12">
        <p className="text-sm text-gray-600 italic leading-relaxed">{personalInfo.summary}</p>
      </section>

      <div className="space-y-12">
        <section>
          <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-6 text-gray-900">Expérience</h2>
          <div className="space-y-8">
            {experiences.map(exp => (
              <div key={exp.id} className="grid grid-cols-4 gap-4">
                <div className="text-[10px] text-gray-400 uppercase tracking-widest pt-1">
                  {exp.startDate} — {exp.current ? 'Présent' : exp.endDate}
                </div>
                <div className="col-span-3">
                  <h3 className="text-sm font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-xs text-gray-500 mb-2">{exp.company}</p>
                  <p className="text-xs text-gray-600 leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-6 text-gray-900">Formation</h2>
          <div className="space-y-6">
            {educations.map(edu => (
              <div key={edu.id} className="grid grid-cols-4 gap-4">
                <div className="text-[10px] text-gray-400 uppercase tracking-widest pt-1">
                  {edu.startDate} — {edu.endDate}
                </div>
                <div className="col-span-3">
                  <h3 className="text-sm font-bold text-gray-900">{edu.degree}</h3>
                  <p className="text-xs text-gray-500">{edu.school}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-4 text-gray-900">Compétences</h2>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {skills.map(skill => (
              <span key={skill.id} className="text-xs text-gray-600">
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default MinimalistTemplate;
