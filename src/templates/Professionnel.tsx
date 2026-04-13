import type { CVData } from '../types/cv';
import { TemplateWrapper } from './TemplateWrapper';

export const Professionnel = ({ data }: { data: CVData }) => {
  const { personalInfo, experiences, educations, skills, theme } = data;

  return (
    <TemplateWrapper data={data}>
      <div className="p-10">
        <header className="border-b-4 pb-6 mb-8" style={{ borderColor: theme.primaryColor }}>
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-2">
            {(personalInfo.firstName || '').toUpperCase()} {(personalInfo.lastName || '').toUpperCase()}
          </h1>
          <p className="text-xl text-gray-600 font-medium">{personalInfo.jobTitle}</p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
            <span>{personalInfo.email}</span>
            <span>{personalInfo.phone}</span>
            <span>{personalInfo.city}</span>
          </div>
        </header>

        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-8 space-y-8">
            <section>
              <h2 className="text-lg font-bold border-b-2 mb-4 pb-1 uppercase tracking-wider" style={{ color: theme.primaryColor, borderColor: theme.primaryColor }}>
                Expériences Professionnelles
              </h2>
              <div className="space-y-6">
                {experiences.map(exp => (
                  <div key={exp.id}>
                    <div className="flex justify-between font-bold text-gray-800">
                      <h3>{exp.position} | {exp.company}</h3>
                      <span>{exp.startDate} - {exp.endDate}</span>
                    </div>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed whitespace-pre-line">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold border-b-2 mb-4 pb-1 uppercase tracking-wider" style={{ color: theme.primaryColor, borderColor: theme.primaryColor }}>
                Formation
              </h2>
              <div className="space-y-4">
                {educations.map(edu => (
                  <div key={edu.id}>
                    <div className="flex justify-between font-bold text-gray-800">
                      <h3>{edu.degree} - {edu.school}</h3>
                      <span>{edu.startDate} - {edu.endDate}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{edu.field}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="col-span-4 space-y-8">
            <section>
              <h2 className="text-lg font-bold border-b-2 mb-4 pb-1 uppercase tracking-wider" style={{ color: theme.primaryColor, borderColor: theme.primaryColor }}>
                Résumé
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">{personalInfo.summary}</p>
            </section>

            <section>
              <h2 className="text-lg font-bold border-b-2 mb-4 pb-1 uppercase tracking-wider" style={{ color: theme.primaryColor, borderColor: theme.primaryColor }}>
                Expertise
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                  <span key={skill.id} className="bg-gray-100 px-3 py-1 rounded text-sm text-gray-700">
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </TemplateWrapper>
  );
};
