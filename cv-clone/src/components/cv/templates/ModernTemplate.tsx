// src/components/cv/templates/ModernTemplate.tsx
import React from 'react';
import { CVData } from '../../../types/cv.d';

interface TemplateProps {
  cv: CVData;
}

export const ModernTemplate: React.FC<TemplateProps> = ({ cv }) => {
  const { profile, summary, experiences, educations, skills, languages } = cv;

  return (
    <div className="bg-white p-8 font-sans text-gray-800">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-wider">{profile.firstName} {profile.lastName}</h1>
        <p className="mt-2 text-sm text-gray-600">
          {profile.address} | {profile.phone} | {profile.email}
        </p>
        <p className="mt-1 text-sm text-blue-600">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">{profile.linkedin}</a>
          {profile.website && (
            <>
              {' | '}
              <a href={profile.website} target="_blank" rel="noopener noreferrer">{profile.website}</a>
            </>
          )}
        </p>
      </header>

      {/* Main Content */}
      <main className="space-y-6">
        {/* Summary */}
        <section>
          <h2 className="text-xl font-semibold border-b-2 border-gray-300 pb-1 mb-3">Summary</h2>
          <p className="text-sm">{summary}</p>
        </section>

        {/* Experience */}
        <section>
          <h2 className="text-xl font-semibold border-b-2 border-gray-300 pb-1 mb-3">Experience</h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id} className="text-sm">
                <div className="flex justify-between">
                  <h3 className="font-bold">{exp.jobTitle}</h3>
                  <p className="text-gray-600">{exp.startDate} - {exp.endDate}</p>
                </div>
                <p className="italic">{exp.company}, {exp.city}</p>
                <p className="mt-1">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <h2 className="text-xl font-semibold border-b-2 border-gray-300 pb-1 mb-3">Education</h2>
          <div className="space-y-4">
            {educations.map((edu) => (
              <div key={edu.id} className="text-sm">
                <div className="flex justify-between">
                  <h3 className="font-bold">{edu.degree}</h3>
                  <p className="text-gray-600">{edu.startDate} - {edu.endDate}</p>
                </div>
                <p className="italic">{edu.school}, {edu.city}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills & Languages */}
        <section className="grid grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold border-b-2 border-gray-300 pb-1 mb-3">Skills</h2>
            <ul className="list-disc list-inside text-sm">
              {skills.map((skill) => (
                <li key={skill.id}>{skill.name}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold border-b-2 border-gray-300 pb-1 mb-3">Languages</h2>
            <ul className="list-disc list-inside text-sm">
              {languages.map((lang) => (
                <li key={lang.id}>{lang.name} ({lang.level})</li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
};
