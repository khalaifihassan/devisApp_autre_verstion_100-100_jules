import React from 'react';
import type { TemplateProps } from '../TemplateWrapper';

const ProfessionalTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, educations, skills, theme } = data;

  return (
    <div className="p-12">
      <header className="border-b-4 pb-6 mb-8" style={{ borderColor: theme.primaryColor }}>
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold tracking-tighter text-slate-900">
              {(personalInfo.firstName || '').toUpperCase()} {(personalInfo.lastName || '').toUpperCase()}
            </h1>
            <p className="text-xl font-medium mt-2" style={{ color: theme.primaryColor }}>
              {personalInfo.jobTitle}
            </p>
          </div>
          <div className="text-right text-sm text-gray-600">
            <p>{personalInfo.email}</p>
            <p>{personalInfo.phone}</p>
            <p>{personalInfo.address}</p>
          </div>
        </div>
      </header>

      <section className="mb-8">
        <h2 className="text-lg font-bold uppercase tracking-widest mb-3 border-b border-gray-200 pb-1">Profil Professionnel</h2>
        <p className="text-sm text-gray-700 leading-relaxed">{personalInfo.summary}</p>
      </section>

      <div className="grid grid-cols-3 gap-10">
        <div className="col-span-2 space-y-8">
          <section>
            <h2 className="text-lg font-bold uppercase tracking-widest mb-4 border-b border-gray-200 pb-1">Expériences</h2>
            <div className="space-y-6">
              {experiences.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between font-bold text-gray-900">
                    <h3>{exp.position}</h3>
                    <span>{exp.startDate} - {exp.current ? 'Présent' : exp.endDate}</span>
                  </div>
                  <p className="font-semibold text-sm mb-2" style={{ color: theme.primaryColor }}>{exp.company}</p>
                  <p className="text-sm text-gray-600 whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold uppercase tracking-widest mb-4 border-b border-gray-200 pb-1">Formation</h2>
            <div className="space-y-4">
              {educations.map(edu => (
                <div key={edu.id}>
                  <div className="flex justify-between font-bold text-gray-900 text-sm">
                    <h3>{edu.degree}</h3>
                    <span>{edu.startDate} - {edu.endDate}</span>
                  </div>
                  <p className="text-sm text-gray-600">{edu.school}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-1">
          <section>
            <h2 className="text-lg font-bold uppercase tracking-widest mb-4 border-b border-gray-200 pb-1">Expertise</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <span
                  key={skill.id}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs font-bold"
                >
                  {skill.name.toUpperCase()}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalTemplate;
