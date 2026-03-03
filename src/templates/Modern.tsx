import React from 'react';
import type { CVData } from '../types/cv';

interface TemplateProps {
  data: CVData;
}

export const ModernTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div id="cv-template" className="bg-white p-8 shadow-lg max-w-[21cm] min-h-[29.7cm] font-sans flex flex-col gap-6">
      {/* Header */}
      <header className="flex justify-between items-start border-b-2 border-blue-600 pb-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-800 uppercase tracking-wide">{data.personalInfo.fullName}</h1>
          <p className="text-xl text-blue-600 font-medium mt-1">{data.personalInfo.jobTitle}</p>
        </div>
        <div className="text-right text-sm text-gray-600">
          <p>{data.personalInfo.email}</p>
          <p>{data.personalInfo.phone}</p>
          <p>{data.personalInfo.address}</p>
        </div>
      </header>

      {/* Summary */}
      <section>
        <h2 className="text-lg font-bold text-blue-600 uppercase border-b border-gray-200 mb-2">Profil</h2>
        <p className="text-gray-700 leading-relaxed text-sm">{data.personalInfo.summary}</p>
      </section>

      <div className="grid grid-cols-3 gap-8 flex-grow">
        {/* Main Content */}
        <div className="col-span-2 flex flex-col gap-6">
          <section>
            <h2 className="text-lg font-bold text-blue-600 uppercase border-b border-gray-200 mb-3">Expériences</h2>
            <div className="flex flex-col gap-4">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between font-bold text-gray-800 text-sm">
                    <span>{exp.position} @ {exp.company}</span>
                    <span className="text-gray-500">{exp.startDate} - {exp.current ? 'Présent' : exp.endDate}</span>
                  </div>
                  <p className="text-xs text-gray-600 mb-1">{exp.location}</p>
                  <p className="text-xs text-gray-700 whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-blue-600 uppercase border-b border-gray-200 mb-3">Formation</h2>
            <div className="flex flex-col gap-3">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between font-bold text-gray-800 text-sm">
                    <span>{edu.degree} - {edu.field}</span>
                    <span className="text-gray-500">{edu.startDate} - {edu.endDate}</span>
                  </div>
                  <p className="text-xs text-gray-600">{edu.school}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-6">
          <section>
            <h2 className="text-lg font-bold text-blue-600 uppercase border-b border-gray-200 mb-3">Compétences</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <span key={skill.id} className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-medium border border-blue-100">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>

          {data.languages.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-blue-600 uppercase border-b border-gray-200 mb-3">Langues</h2>
              <div className="flex flex-col gap-1">
                {data.languages.map((lang) => (
                  <div key={lang.id} className="flex justify-between text-xs">
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-gray-500">{lang.level}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.interests.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-blue-600 uppercase border-b border-gray-200 mb-3">Loisirs</h2>
              <ul className="list-disc list-inside text-xs text-gray-700">
                {data.interests.map((interest, i) => (
                  <li key={i}>{interest}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
