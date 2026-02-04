import React from 'react';
import type { TemplateProps } from './TemplateProps';

const CreativeTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, educations, skills, theme } = data;

  return (
    <div className="bg-zinc-50 min-h-[1123px] p-0 font-sans overflow-hidden">
      <div className="h-4" style={{ backgroundColor: theme.primaryColor }} />
      <div className="p-12">
        <div className="flex justify-between items-start mb-16">
          <div className="max-w-md">
            <h1 className="text-6xl font-black uppercase leading-tight mb-4" style={{ color: theme.primaryColor }}>
              {personalInfo.firstName}<br />{personalInfo.lastName}
            </h1>
            <div className="h-2 w-20 mb-6" style={{ backgroundColor: theme.primaryColor }} />
            <p className="text-2xl font-bold text-zinc-800 mb-4">{personalInfo.jobTitle}</p>
            <p className="text-zinc-600 leading-relaxed">{personalInfo.summary}</p>
          </div>
          <div className="text-right space-y-2 text-zinc-500 font-medium">
            <p className="hover:text-black transition-colors">{personalInfo.email}</p>
            <p>{personalInfo.phone}</p>
            <p>{personalInfo.city}, {personalInfo.country}</p>
            {personalInfo.website && <p className="text-primary-600">{personalInfo.website}</p>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-16">
          <section>
            <h2 className="text-xl font-black uppercase mb-8 pb-2 border-b-4 border-zinc-200 inline-block">Expérience</h2>
            <div className="space-y-12">
              {experiences.map(exp => (
                <div key={exp.id} className="relative">
                   <div className="absolute -left-4 top-0 w-1 h-full bg-zinc-100" />
                   <h3 className="font-bold text-lg mb-1">{exp.position}</h3>
                   <p className="font-bold text-zinc-400 mb-4 uppercase text-xs tracking-widest">{exp.company} / {exp.startDate} - {exp.endDate}</p>
                   <p className="text-sm text-zinc-600 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="space-y-16">
            <section>
              <h2 className="text-xl font-black uppercase mb-8 pb-2 border-b-4 border-zinc-200 inline-block">Formation</h2>
              <div className="space-y-6">
                {educations.map(edu => (
                  <div key={edu.id}>
                    <h3 className="font-bold">{edu.degree}</h3>
                    <p className="text-zinc-500 text-sm">{edu.school}</p>
                    <p className="text-zinc-400 text-xs italic">{edu.startDate} - {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-black uppercase mb-8 pb-2 border-b-4 border-zinc-200 inline-block">Compétences</h2>
              <div className="flex flex-wrap gap-3">
                {skills.map(skill => (
                  <span
                    key={skill.id}
                    className="px-4 py-2 bg-white shadow-sm border border-zinc-100 rounded-full text-sm font-bold text-zinc-700"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreativeTemplate;
