import React from 'react';
import type { TemplateProps } from './ModernTemplate';

export const ClassicTemplate: React.FC<TemplateProps> = ({ data, font }) => {
  return (
    <div style={{ fontFamily: font || 'Times New Roman' }} className="p-16 bg-white min-h-[1122px] w-[794px] shadow-lg mx-auto text-black border-[12px] border-double border-gray-200">
      <header className="text-center mb-10 border-b border-black pb-6">
        <h1 className="text-3xl font-bold uppercase mb-2 tracking-widest">{data.personalInfo.firstName} {data.personalInfo.lastName}</h1>
        <p className="text-sm uppercase tracking-wide mb-4 font-bold">{data.personalInfo.jobTitle}</p>
        <div className="text-xs space-x-4 italic">
          <span>{data.personalInfo.address}, {data.personalInfo.city}</span>
          <span>•</span>
          <span>{data.personalInfo.phone}</span>
          <span>•</span>
          <span>{data.personalInfo.email}</span>
        </div>
      </header>

      <div className="space-y-8">
        <section>
          <h2 className="text-sm font-bold border-b border-black mb-3 pb-0.5 uppercase tracking-widest">Summary</h2>
          <p className="text-xs leading-relaxed text-justify">{data.personalInfo.summary}</p>
        </section>

        <section>
          <h2 className="text-sm font-bold border-b border-black mb-4 pb-0.5 uppercase tracking-widest">Professional Experience</h2>
          <div className="space-y-6">
            {data.experiences.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between font-bold text-xs uppercase mb-1">
                  <span>{exp.position}</span>
                  <span>{exp.startDate} – {exp.endDate}</span>
                </div>
                <div className="text-xs italic mb-2">{exp.company}, {exp.city}</div>
                <p className="text-xs leading-relaxed whitespace-pre-line text-justify">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-bold border-b border-black mb-3 pb-0.5 uppercase tracking-widest">Education</h2>
          {data.education.map(edu => (
            <div key={edu.id} className="flex justify-between text-xs mb-2">
              <div>
                <span className="font-bold">{edu.school}</span>, {edu.degree} in {edu.fieldOfStudy}
              </div>
              <span className="italic">{edu.endDate}</span>
            </div>
          ))}
        </section>

        <section>
          <h2 className="text-sm font-bold border-b border-black mb-3 pb-0.5 uppercase tracking-widest">Skills</h2>
          <p className="text-xs italic">
            {data.skills.map(s => s.name).join(', ')}
          </p>
        </section>
      </div>
    </div>
  );
};
