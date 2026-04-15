import React from 'react';
import type { TemplateProps } from '../TemplateWrapper';

const ModernTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, educations, skills, theme } = data;

  return (
    <div className="flex h-full min-h-[297mm]">
      {/* Sidebar */}
      <div
        className="w-1/3 p-8 text-white"
        style={{ backgroundColor: theme.primaryColor }}
      >
        <div className="mb-8">
          {personalInfo.photoUrl && (
            <img
              src={personalInfo.photoUrl}
              alt="Profile"
              className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-white/20 object-cover"
            />
          )}
          <h1 className="text-2xl font-bold text-center uppercase tracking-wider">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <p className="text-center text-white/80 font-medium mt-1 uppercase text-sm">
            {personalInfo.jobTitle}
          </p>
        </div>

        <div className="space-y-6">
          <section>
            <h2 className="text-lg font-bold border-b border-white/30 mb-3 pb-1 uppercase text-sm">Contact</h2>
            <div className="space-y-2 text-sm">
              <p>{personalInfo.email}</p>
              <p>{personalInfo.phone}</p>
              <p>{personalInfo.address}</p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold border-b border-white/30 mb-3 pb-1 uppercase text-sm">Compétences</h2>
            <div className="space-y-3">
              {skills.map(skill => (
                <div key={skill.id}>
                  <div className="flex justify-between text-xs mb-1">
                    <span>{skill.name}</span>
                  </div>
                  <div className="w-full bg-white/20 h-1.5 rounded-full">
                    <div
                      className="bg-white h-full rounded-full"
                      style={{ width: `${(skill.level / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-10 bg-white">
        <section className="mb-8">
          <h2
            className="text-xl font-bold mb-4 uppercase tracking-wide border-b-2 pb-1 inline-block"
            style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}
          >
            Profil
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm">{personalInfo.summary}</p>
        </section>

        <section className="mb-8">
          <h2
            className="text-xl font-bold mb-4 uppercase tracking-wide border-b-2 pb-1 inline-block"
            style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}
          >
            Expériences
          </h2>
          <div className="space-y-6">
            {experiences.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-gray-800">{exp.position}</h3>
                  <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {exp.startDate} - {exp.current ? 'Présent' : exp.endDate}
                  </span>
                </div>
                <p className="text-sm font-semibold mb-2" style={{ color: theme.primaryColor }}>{exp.company}</p>
                <p className="text-sm text-gray-600 whitespace-pre-line">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2
            className="text-xl font-bold mb-4 uppercase tracking-wide border-b-2 pb-1 inline-block"
            style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}
          >
            Formation
          </h2>
          <div className="space-y-4">
            {educations.map(edu => (
              <div key={edu.id}>
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-gray-800">{edu.degree}</h3>
                  <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {edu.startDate} - {edu.endDate}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{edu.school}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ModernTemplate;
