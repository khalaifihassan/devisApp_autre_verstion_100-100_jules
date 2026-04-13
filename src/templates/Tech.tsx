import type { CVData } from '../types/cv';
import { TemplateWrapper } from './TemplateWrapper';

export const Tech = ({ data }: { data: CVData }) => {
  const { personalInfo, experiences, educations, skills } = data;

  return (
    <TemplateWrapper data={data}>
      <div className="bg-[#0f172a] h-full text-gray-300 font-mono text-[13px] p-10 overflow-hidden">
        <header className="mb-10 border-l-4 border-emerald-500 pl-6">
          <h1 className="text-3xl font-bold text-white mb-1 tracking-tighter">
            {personalInfo.firstName.toLowerCase()}.{personalInfo.lastName.toLowerCase()}()
          </h1>
          <p className="text-emerald-500 font-bold mb-4">// {personalInfo.jobTitle}</p>
          <div className="flex gap-6 opacity-60">
            <span>{personalInfo.email}</span>
            <span>{personalInfo.phone}</span>
            <span>{personalInfo.city}</span>
          </div>
        </header>

        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-8 space-y-10">
            <section>
              <h2 className="text-emerald-500 font-bold mb-4 flex items-center gap-2">
                <span className="text-gray-600">01.</span> EXECUTION_HISTORY
              </h2>
              <div className="space-y-8">
                {experiences.map(exp => (
                  <div key={exp.id} className="relative pl-4 border-l border-gray-800">
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="text-white font-bold">{exp.position} @ {exp.company}</h3>
                      <span className="text-[11px] text-gray-500">[{exp.startDate} - {exp.endDate}]</span>
                    </div>
                    <p className="leading-relaxed opacity-80 whitespace-pre-line">
                      {'{'}{exp.description}{'}'}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-emerald-500 font-bold mb-4 flex items-center gap-2">
                <span className="text-gray-600">02.</span> ACADEMIC_MODULES
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {educations.map(edu => (
                  <div key={edu.id} className="bg-slate-800/50 p-4 border border-slate-700/50 rounded">
                    <h3 className="text-white text-xs font-bold mb-1">{edu.degree}</h3>
                    <p className="text-[11px] opacity-60 mb-1">{edu.school}</p>
                    <p className="text-[10px] text-emerald-500/50">{edu.startDate}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="col-span-4 space-y-10">
            <section>
              <h2 className="text-emerald-500 font-bold mb-4 flex items-center gap-2">
                <span className="text-gray-600">03.</span> STACK
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                  <span key={skill.id} className="px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded text-[11px]">
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-emerald-500 font-bold mb-4 flex items-center gap-2">
                <span className="text-gray-600">04.</span> ABOUT
              </h2>
              <p className="leading-relaxed opacity-60 text-[12px]">
                /* {personalInfo.summary} */
              </p>
            </section>
          </div>
        </div>
      </div>
    </TemplateWrapper>
  );
};
