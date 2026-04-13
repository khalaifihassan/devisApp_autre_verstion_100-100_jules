import type { CVData } from '../types/cv';
import { TemplateWrapper } from './TemplateWrapper';

export const Minimaliste = ({ data }: { data: CVData }) => {
  const { personalInfo, experiences, educations, skills } = data;

  return (
    <TemplateWrapper data={data}>
      <div className="p-12 max-w-2xl mx-auto space-y-10">
        <header className="text-center space-y-2">
          <h1 className="text-3xl font-light tracking-[0.2em] text-gray-900 uppercase">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <div className="text-xs text-gray-500 uppercase tracking-widest flex justify-center gap-4">
            <span>{personalInfo.email}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
          </div>
        </header>

        <section className="space-y-4">
          <p className="text-sm text-gray-600 leading-relaxed text-center italic px-8">
            "{personalInfo.summary}"
          </p>
        </section>

        <div className="space-y-10">
          <section>
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6 border-b pb-2">Expérience</h2>
            <div className="space-y-8">
              {experiences.map(exp => (
                <div key={exp.id} className="grid grid-cols-4 gap-4">
                  <div className="text-[10px] text-gray-400 uppercase pt-1">
                    {exp.startDate} - {exp.endDate}
                  </div>
                  <div className="col-span-3">
                    <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">{exp.position}</h3>
                    <p className="text-xs text-gray-500 mb-2">{exp.company}</p>
                    <p className="text-xs text-gray-600 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6 border-b pb-2">Formation</h2>
            <div className="space-y-6">
              {educations.map(edu => (
                <div key={edu.id} className="grid grid-cols-4 gap-4">
                  <div className="text-[10px] text-gray-400 uppercase pt-1">{edu.startDate}</div>
                  <div className="col-span-3">
                    <h3 className="text-sm font-semibold text-gray-800">{edu.degree}</h3>
                    <p className="text-xs text-gray-500">{edu.school}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 border-b pb-2">Expertise</h2>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {skills.map(skill => (
                <span key={skill.id} className="text-xs text-gray-600">
                  {skill.name.toUpperCase()}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </TemplateWrapper>
  );
};
