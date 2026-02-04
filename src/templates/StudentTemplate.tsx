import React from 'react';
import type { TemplateProps } from './TemplateProps';

const StudentTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, educations, skills, theme } = data;

  return (
    <div className="p-10 bg-white min-h-[1123px] text-gray-800 font-sans border-t-8" style={{ borderTopColor: theme.primaryColor }}>
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-1">{personalInfo.firstName} {personalInfo.lastName}</h1>
          <p className="text-xl text-gray-500 uppercase tracking-wide">{personalInfo.jobTitle}</p>
        </div>
        <div className="text-right text-sm text-gray-600">
          <p>{personalInfo.email}</p>
          <p>{personalInfo.phone}</p>
          <p>{personalInfo.city}</p>
        </div>
      </div>

      <div className="mb-10">
        <h2 className="text-lg font-bold border-b-2 mb-4 pb-1 uppercase" style={{ color: theme.primaryColor, borderColor: theme.primaryColor }}>Profil</h2>
        <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
      </div>

      <div className="mb-10">
        <h2 className="text-lg font-bold border-b-2 mb-4 pb-1 uppercase" style={{ color: theme.primaryColor, borderColor: theme.primaryColor }}>Formation</h2>
        <div className="space-y-6">
          {educations.map(edu => (
            <div key={edu.id}>
              <div className="flex justify-between font-bold text-gray-900">
                <h3>{edu.degree}</h3>
                <span>{edu.startDate} - {edu.endDate}</span>
              </div>
              <p className="text-gray-700">{edu.school} | {edu.location}</p>
              <p className="text-sm text-gray-600 mt-1 italic">{edu.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-10">
        <section>
          <h2 className="text-lg font-bold border-b-2 mb-4 pb-1 uppercase" style={{ color: theme.primaryColor, borderColor: theme.primaryColor }}>Projets & Expériences</h2>
          <div className="space-y-4">
            {experiences.map(exp => (
              <div key={exp.id}>
                <h3 className="font-bold text-gray-900 text-sm">{exp.position} - {exp.company}</h3>
                <p className="text-xs text-gray-500 mb-1">{exp.startDate} - {exp.endDate}</p>
                <p className="text-xs text-gray-700">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold border-b-2 mb-4 pb-1 uppercase" style={{ color: theme.primaryColor, borderColor: theme.primaryColor }}>Compétences</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map(skill => (
              <span key={skill.id} className="bg-gray-100 px-3 py-1 rounded text-sm text-gray-700 border border-gray-200">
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
