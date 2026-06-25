import { useCVStore } from '../store/useCVStore';
import { TemplateWrapper } from './TemplateWrapper';
import { Terminal, Cpu, Code } from 'lucide-react';

export const Tech = () => {
  const { cv } = useCVStore();

  const { personalInfo, experiences, educations, skills, theme } = cv;

  return (
    <TemplateWrapper>
      <div className="bg-[#0f172a] text-gray-300 h-full p-10 font-mono text-xs">
        <header className="mb-10 border-l-4 pl-6" style={{ borderColor: theme.primaryColor }}>
          <h1 className="text-3xl font-bold text-white mb-2">
            <span style={{ color: theme.primaryColor }}>{'>'}</span> {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <p className="text-lg opacity-80">{personalInfo.jobTitle}</p>
          <div className="mt-4 flex gap-6 opacity-60">
            <span>{personalInfo.email}</span>
            <span>{personalInfo.phone}</span>
          </div>
        </header>

        <div className="grid grid-cols-3 gap-10">
          <div className="col-span-2 space-y-8">
            <section>
              <h2 className="text-white font-bold flex items-center gap-2 mb-4 text-sm uppercase tracking-widest">
                <Terminal className="w-4 h-4" /> root@experience:~#
              </h2>
              <div className="space-y-6">
                {experiences.map(exp => (
                  <div key={exp.id} className="border-l border-gray-800 pl-6 relative">
                    <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-gray-700" />
                    <h3 className="text-white font-bold text-sm mb-1">{exp.position} @ {exp.company}</h3>
                    <p className="text-[10px] mb-2 opacity-50">{exp.startDate} - {exp.endDate}</p>
                    <p className="leading-relaxed opacity-80">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-white font-bold flex items-center gap-2 mb-4 text-sm uppercase tracking-widest">
                <Cpu className="w-4 h-4" /> root@education:~#
              </h2>
              <div className="space-y-4">
                {educations.map(edu => (
                  <div key={edu.id}>
                    <p className="text-white">{edu.degree}</p>
                    <p className="opacity-50">{edu.school} | {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-8">
            <section className="bg-[#1e293b] p-6 rounded-lg border border-gray-800">
              <h2 className="text-white font-bold flex items-center gap-2 mb-6 text-sm uppercase">
                <Code className="w-4 h-4" /> Skills
              </h2>
              <div className="space-y-4">
                {skills.map(s => (
                  <div key={s.id}>
                    <div className="flex justify-between mb-1">
                      <span>{s.name}</span>
                      <span style={{ color: theme.primaryColor }}>{s.level * 20}%</span>
                    </div>
                    <div className="h-1 bg-gray-900 rounded-full">
                      <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${s.level * 20}%`, backgroundColor: theme.primaryColor }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="p-6 opacity-60">
              <h2 className="text-white font-bold mb-4 uppercase text-xs tracking-tighter">// Summary</h2>
              <p className="leading-relaxed">{personalInfo.summary}</p>
            </section>
          </aside>
        </div>
      </div>
      <style>{`
        .a4-page { background-color: #0f172a !important; color: #94a3b8 !important; }
        .section-title { border-color: #1e293b !important; color: #f8fafc !important; }
      `}</style>
    </TemplateWrapper>
  );
};
