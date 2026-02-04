import React from 'react';
import type { TemplateProps } from './ModernTemplate';

export const StudentTemplate: React.FC<TemplateProps> = ({ data, color, font }) => {
  return (
    <div style={{ fontFamily: font }} className="p-8 bg-gray-50 min-h-[1122px] w-[794px] shadow-lg mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-sm border-t-8" style={{ borderColor: color }}>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold">{data.personalInfo.firstName} {data.personalInfo.lastName}</h1>
            <p className="text-lg text-gray-500">{data.personalInfo.jobTitle}</p>
          </div>
          <div className="text-right text-sm text-gray-400">
            <p>{data.personalInfo.email}</p>
            <p>{data.personalInfo.phone}</p>
          </div>
        </div>

        <section className="mb-8">
          <h2 className="text-sm font-bold text-white px-3 py-1 rounded inline-block mb-4" style={{ backgroundColor: color }}>FORMATION</h2>
          <div className="space-y-4">
            {data.education.map(edu => (
              <div key={edu.id} className="border-l-2 pl-4 ml-2" style={{ borderColor: color }}>
                <h3 className="font-bold">{edu.degree}</h3>
                <p className="text-sm">{edu.school}</p>
                <p className="text-xs text-gray-400 font-medium">{edu.startDate} - {edu.endDate}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-sm font-bold text-white px-3 py-1 rounded inline-block mb-4" style={{ backgroundColor: color }}>EXPÉRIENCES</h2>
          <div className="space-y-4">
            {data.experiences.map(exp => (
              <div key={exp.id} className="border-l-2 pl-4 ml-2" style={{ borderColor: color }}>
                <h3 className="font-bold">{exp.position}</h3>
                <p className="text-sm">{exp.company}</p>
                <p className="text-xs text-gray-400 font-medium">{exp.startDate} - {exp.endDate}</p>
                <p className="text-xs mt-2 text-gray-600">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-8">
          <section>
            <h2 className="text-sm font-bold text-white px-3 py-1 rounded inline-block mb-4" style={{ backgroundColor: color }}>COMPÉTENCES</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map(s => <span key={s.id} className="text-xs bg-gray-100 px-2 py-1 rounded">{s.name}</span>)}
            </div>
          </section>
          <section>
            <h2 className="text-sm font-bold text-white px-3 py-1 rounded inline-block mb-4" style={{ backgroundColor: color }}>LANGUES</h2>
            <div className="text-xs space-y-1">
              {data.languages.map(l => <p key={l.id} className="flex justify-between font-medium"><span>{l.name}</span><span className="text-gray-400">{l.level}</span></p>)}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
