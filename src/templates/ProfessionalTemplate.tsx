import React from 'react';
import type { TemplateProps } from './ModernTemplate';

export const ProfessionalTemplate: React.FC<TemplateProps> = ({ data, color, font }) => {
  return (
    <div style={{ fontFamily: font }} className="p-10 bg-white min-h-[1122px] w-[794px] shadow-lg mx-auto">
      <div className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-5xl font-serif font-bold text-gray-900">{data.personalInfo.lastName.toUpperCase()}</h1>
          <h2 className="text-3xl font-serif text-gray-600">{data.personalInfo.firstName}</h2>
          <p className="mt-4 text-xl font-medium tracking-wide uppercase" style={{ color }}>{data.personalInfo.jobTitle}</p>
        </div>
        <div className="text-right text-sm space-y-1 text-gray-600 border-r-4 pr-4" style={{ borderColor: color }}>
          <p>{data.personalInfo.phone}</p>
          <p>{data.personalInfo.email}</p>
          <p>{data.personalInfo.city}, {data.personalInfo.country}</p>
          {data.personalInfo.linkedin && <p>{data.personalInfo.linkedin}</p>}
        </div>
      </div>

      <div className="space-y-8">
        <section>
          <h3 className="text-sm font-bold uppercase tracking-widest border-b mb-4 pb-1" style={{ borderColor: color, color }}>Profil Professionnel</h3>
          <p className="text-sm leading-relaxed text-gray-700">{data.personalInfo.summary}</p>
        </section>

        <section>
          <h3 className="text-sm font-bold uppercase tracking-widest border-b mb-4 pb-1" style={{ borderColor: color, color }}>Expérience</h3>
          <div className="space-y-6">
            {data.experiences.map((exp) => (
              <div key={exp.id} className="grid grid-cols-4 gap-4">
                <div className="text-xs font-bold text-gray-500">{exp.startDate} - {exp.current ? 'Présent' : exp.endDate}</div>
                <div className="col-span-3">
                  <h4 className="font-bold text-gray-900">{exp.position}</h4>
                  <p className="text-sm italic text-gray-600 mb-2">{exp.company}, {exp.city}</p>
                  <p className="text-sm text-gray-700 whitespace-pre-line">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-sm font-bold uppercase tracking-widest border-b mb-4 pb-1" style={{ borderColor: color, color }}>Formation</h3>
          <div className="space-y-4">
            {data.education.map((edu) => (
              <div key={edu.id} className="grid grid-cols-4 gap-4">
                <div className="text-xs font-bold text-gray-500">{edu.startDate} - {edu.endDate}</div>
                <div className="col-span-3">
                  <h4 className="font-bold text-gray-900">{edu.degree}</h4>
                  <p className="text-sm text-gray-600">{edu.school}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
