import React from 'react';
import type { TemplateProps } from '../TemplateWrapper';

const StudentTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, educations, skills, theme } = data;

  return (
    <div className="p-10">
      <div className="flex items-center gap-8 mb-10 pb-8 border-b-2 border-gray-100">
        <div
          className="w-24 h-24 rounded-2xl flex items-center justify-center text-4xl font-bold text-white shadow-lg shrink-0"
          style={{ backgroundColor: theme.primaryColor }}
        >
          {personalInfo.firstName?.[0]}{personalInfo.lastName?.[0]}
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{personalInfo.firstName} {personalInfo.lastName}</h1>
          <p className="text-lg text-gray-500 mb-2">{personalInfo.jobTitle}</p>
          <div className="flex gap-4 text-sm text-gray-400">
            <span>{personalInfo.email}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <section>
          <h2 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-4">Objectif</h2>
          <p className="text-gray-700 bg-gray-50 p-4 rounded-xl border border-gray-100">{personalInfo.summary}</p>
        </section>

        <section>
          <h2 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-4">Formation</h2>
          <div className="grid grid-cols-2 gap-4">
            {educations.map(edu => (
              <div key={edu.id} className="p-4 rounded-xl border-2 border-gray-50">
                <p className="text-xs font-bold opacity-40 mb-1">{edu.startDate} - {edu.endDate}</p>
                <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                <p className="text-sm text-gray-600">{edu.school}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-4">Expériences & Stages</h2>
          <div className="space-y-4">
            {experiences.map(exp => (
              <div key={exp.id} className="flex gap-4">
                <div className="w-1 bg-gray-100 rounded-full" />
                <div>
                  <h3 className="font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-sm font-medium mb-1" style={{ color: theme.primaryColor }}>{exp.company}</p>
                  <p className="text-xs text-gray-600">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-4">Compétences</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map(skill => (
              <span key={skill.id} className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-700">
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default StudentTemplate;
