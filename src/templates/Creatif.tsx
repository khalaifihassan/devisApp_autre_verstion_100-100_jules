import type { CVData } from '../types/cv';
import { TemplateWrapper } from './TemplateWrapper';

export const Creatif = ({ data }: { data: CVData }) => {
  const { personalInfo, experiences, educations, skills, theme } = data;

  return (
    <TemplateWrapper data={data}>
      <div className="flex h-full flex-col">
        <header
          className="p-10 text-white flex justify-between items-end relative overflow-hidden"
          style={{ backgroundColor: theme.primaryColor }}
        >
          <div className="relative z-10">
            <h1 className="text-5xl font-black italic tracking-tighter">
              {personalInfo.firstName}
              <br />
              {personalInfo.lastName}
            </h1>
            <p className="text-xl mt-2 opacity-90 font-medium uppercase tracking-widest">{personalInfo.jobTitle}</p>
          </div>
          <div className="text-right relative z-10 text-sm opacity-80">
            <p>{personalInfo.email}</p>
            <p>{personalInfo.phone}</p>
            <p>{personalInfo.city}</p>
          </div>
          {/* Decorative element */}
          <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        </header>

        <div className="flex-1 grid grid-cols-12 gap-0">
          <div className="col-span-4 bg-gray-50 p-8 border-r border-gray-200">
            <section className="mb-10">
              <h2 className="text-sm font-black uppercase tracking-tighter mb-4" style={{ color: theme.primaryColor }}>
                À propos de moi
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">{personalInfo.summary}</p>
            </section>

            <section>
              <h2 className="text-sm font-black uppercase tracking-tighter mb-6" style={{ color: theme.primaryColor }}>
                Mes Super-pouvoirs
              </h2>
              <div className="space-y-4">
                {skills.map(skill => (
                  <div key={skill.id} className="group">
                    <div className="flex justify-between text-xs font-bold mb-1 uppercase">
                      <span>{skill.name}</span>
                      <span>{skill.level}/5</span>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(i => (
                        <div
                          key={i}
                          className={`h-2 flex-1 rounded-sm transition-all ${i <= skill.level ? '' : 'bg-gray-200'}`}
                          style={{ backgroundColor: i <= skill.level ? theme.primaryColor : undefined }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="col-span-8 p-10 space-y-10">
            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px flex-1 bg-gray-200" />
                <h2 className="text-sm font-black uppercase tracking-tighter" style={{ color: theme.primaryColor }}>
                  Parcours Professionnel
                </h2>
              </div>
              <div className="space-y-8">
                {experiences.map(exp => (
                  <div key={exp.id} className="relative pl-6 border-l-2 border-gray-100">
                    <div
                      className="absolute left-[-5px] top-1 w-2 h-2 rounded-full"
                      style={{ backgroundColor: theme.primaryColor }}
                    />
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-gray-800">{exp.position}</h3>
                      <span className="text-[10px] font-bold text-gray-400 uppercase">{exp.startDate} - {exp.endDate}</span>
                    </div>
                    <p className="text-xs font-bold mb-2 opacity-70 uppercase tracking-wider">{exp.company}</p>
                    <p className="text-xs text-gray-500 leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px flex-1 bg-gray-200" />
                <h2 className="text-sm font-black uppercase tracking-tighter" style={{ color: theme.primaryColor }}>
                  Éducation
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-6">
                {educations.map(edu => (
                  <div key={edu.id} className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="text-[10px] font-bold text-gray-400 mb-1">{edu.startDate} - {edu.endDate}</p>
                    <h3 className="text-xs font-bold text-gray-800 mb-1">{edu.degree}</h3>
                    <p className="text-[10px] text-gray-500 uppercase">{edu.school}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </TemplateWrapper>
  );
};
