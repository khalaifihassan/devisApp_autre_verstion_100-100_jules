import React from 'react';
import type { TemplateProps } from '../TemplateWrapper';

const TechTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, educations, skills } = data;

  return (
    <div className="bg-[#0f172a] text-slate-300 min-h-[297mm] p-12 font-mono text-sm">
      <header className="mb-10">
        <div className="text-emerald-400 mb-2 font-bold">{'{/* Professional Profile */}'}</div>
        <h1 className="text-4xl font-bold text-white mb-4 tracking-tighter">
          {personalInfo.firstName}_<span className="text-emerald-400">{personalInfo.lastName}</span>
        </h1>
        <div className="grid grid-cols-2 gap-2 opacity-70">
          <div>$ email: {personalInfo.email}</div>
          <div>$ phone: {personalInfo.phone}</div>
          <div>$ location: {personalInfo.address}</div>
          <div>$ role: {personalInfo.jobTitle}</div>
        </div>
      </header>

      <section className="mb-10">
        <div className="text-emerald-400 mb-2 font-bold underline">root@resume:~# cat about_me.txt</div>
        <p className="leading-relaxed border-l-2 border-emerald-400/30 pl-4 py-2">
          {personalInfo.summary}
        </p>
      </section>

      <div className="grid grid-cols-12 gap-10">
        <div className="col-span-8 space-y-10">
          <section>
            <div className="text-emerald-400 mb-4 font-bold underline">root@resume:~# ls -l experiences/</div>
            <div className="space-y-6">
              {experiences.map(exp => (
                <div key={exp.id} className="group">
                  <div className="flex justify-between text-white font-bold mb-1">
                    <span>{'>'} {exp.position}</span>
                    <span className="text-emerald-400">[{exp.startDate} - {exp.current ? 'current' : exp.endDate}]</span>
                  </div>
                  <div className="text-xs text-slate-500 mb-2">@ {exp.company}</div>
                  <p className="text-xs opacity-80 leading-relaxed whitespace-pre-line">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="text-emerald-400 mb-4 font-bold underline">root@resume:~# ls -l education/</div>
            <div className="space-y-4">
              {educations.map(edu => (
                <div key={edu.id}>
                  <div className="text-white font-bold">{edu.degree}</div>
                  <div className="text-xs opacity-60">{edu.school} | {edu.endDate}</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-4">
          <section>
            <div className="text-emerald-400 mb-4 font-bold underline">./stack.sh</div>
            <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
              {skills.map(skill => (
                <div key={skill.id} className="mb-3 last:mb-0">
                  <div className="flex justify-between text-[10px] uppercase mb-1">
                    <span>{skill.name}</span>
                    <span>{skill.level}/5</span>
                  </div>
                  <div className="w-full bg-slate-900 h-1">
                    <div
                      className="bg-emerald-400 h-full shadow-[0_0_8px_rgba(52,211,153,0.5)]"
                      style={{ width: `${(skill.level / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TechTemplate;
