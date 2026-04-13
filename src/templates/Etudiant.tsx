import type { CVData } from '../types/cv';
import { TemplateWrapper } from './TemplateWrapper';

export const Etudiant = ({ data }: { data: CVData }) => {
  const { personalInfo, experiences, educations, skills, theme } = data;

  return (
    <TemplateWrapper data={data}>
      <div className="p-8 space-y-8">
        <header className="flex items-center gap-8">
          <div
            className="w-32 h-32 rounded-2xl flex items-center justify-center text-white text-4xl font-bold"
            style={{ backgroundColor: theme.primaryColor }}
          >
            {personalInfo.firstName[0]}{personalInfo.lastName[0]}
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900">
              {personalInfo.firstName} {personalInfo.lastName}
            </h1>
            <p className="text-xl text-gray-500 font-medium mt-1">{personalInfo.jobTitle}</p>
            <div className="flex gap-4 mt-3 text-sm text-gray-400">
              <span>{personalInfo.email}</span>
              <span>•</span>
              <span>{personalInfo.phone}</span>
              <span>•</span>
              <span>{personalInfo.city}</span>
            </div>
          </div>
        </header>

        <section className="bg-gray-50 p-6 rounded-2xl">
          <h2 className="text-lg font-bold mb-3 flex items-center gap-2" style={{ color: theme.primaryColor }}>
            <span className="w-1.5 h-6 rounded-full" style={{ backgroundColor: theme.primaryColor }} />
            Objectif
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">{personalInfo.summary}</p>
        </section>

        <div className="grid grid-cols-2 gap-8">
          <section className="space-y-6">
            <div>
              <h2 className="text-lg font-bold mb-4 uppercase tracking-wider text-gray-800 border-b-2 pb-1" style={{ borderColor: theme.primaryColor }}>
                Formation
              </h2>
              <div className="space-y-4">
                {educations.map(edu => (
                  <div key={edu.id} className="relative pl-4 border-l-2 border-gray-100">
                    <h3 className="text-sm font-bold text-gray-800">{edu.degree}</h3>
                    <p className="text-xs text-blue-600 font-medium">{edu.school}</p>
                    <p className="text-[10px] text-gray-400 mt-1">{edu.startDate} - {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-4 uppercase tracking-wider text-gray-800 border-b-2 pb-1" style={{ borderColor: theme.primaryColor }}>
                Compétences
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                  <span key={skill.id} className="bg-white border-2 px-3 py-1 rounded-full text-xs font-bold text-gray-600" style={{ borderColor: theme.primaryColor + '20' }}>
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-4 uppercase tracking-wider text-gray-800 border-b-2 pb-1" style={{ borderColor: theme.primaryColor }}>
              Expériences & Projets
            </h2>
            <div className="space-y-6">
              {experiences.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-sm font-bold text-gray-800">{exp.position}</h3>
                    <span className="text-[10px] text-gray-400 font-bold">{exp.startDate}</span>
                  </div>
                  <p className="text-xs text-gray-500 font-bold mb-2">{exp.company}</p>
                  <p className="text-xs text-gray-600 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </TemplateWrapper>
  );
};
