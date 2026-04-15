import React from 'react';
import type { TemplateProps } from '../TemplateWrapper';

const CreativeTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, skills, theme } = data;

  return (
    <div className="h-full min-h-[297mm] flex flex-col bg-slate-50">
      <div
        className="h-48 p-12 flex flex-col justify-end relative overflow-hidden"
        style={{ backgroundColor: theme.primaryColor }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 transform scale-150" />
        <h1 className="text-5xl font-black text-white relative z-10">
          {personalInfo.firstName}<br />{personalInfo.lastName}
        </h1>
      </div>

      <div className="flex-1 grid grid-cols-12">
        <div className="col-span-4 p-10 bg-slate-100 space-y-10">
          <section>
            <h2 className="text-sm font-black uppercase tracking-widest mb-4 opacity-50">Contact</h2>
            <div className="space-y-2 text-sm font-medium">
              <p>{personalInfo.email}</p>
              <p>{personalInfo.phone}</p>
              <p>{personalInfo.address}</p>
            </div>
          </section>

          <section>
            <h2 className="text-sm font-black uppercase tracking-widest mb-4 opacity-50">Compétences</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <span
                  key={skill.id}
                  className="px-3 py-1 bg-white shadow-sm rounded-full text-xs font-bold"
                  style={{ color: theme.primaryColor }}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-8 p-12 space-y-10">
          <section>
            <h2
              className="text-2xl font-black mb-4 italic"
              style={{ color: theme.primaryColor }}
            >
              À propos de moi
            </h2>
            <p className="text-gray-600 leading-relaxed">{personalInfo.summary}</p>
          </section>

          <section>
            <h2
              className="text-2xl font-black mb-6 italic"
              style={{ color: theme.primaryColor }}
            >
              Parcours
            </h2>
            <div className="space-y-8 relative before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-gray-200 before:rounded">
              {experiences.map(exp => (
                <div key={exp.id} className="pl-6 relative before:absolute before:left-[-4px] before:top-2 before:w-3 before:h-3 before:rounded-full before:bg-white before:border-2 before:border-blue-500">
                  <h3 className="font-black text-gray-800">{exp.position}</h3>
                  <p className="text-sm font-bold opacity-70 mb-2">{exp.company} | {exp.startDate} - {exp.current ? 'Now' : exp.endDate}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CreativeTemplate;
