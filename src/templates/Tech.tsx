import React from 'react';
import { useTranslation } from 'react-i18next';
import { CVData } from '../types/cv';
import TemplateWrapper from './TemplateWrapper';

interface TemplateProps {
  cv: CVData;
}

const Tech: React.FC<TemplateProps> = ({ cv }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = cv;

  return (
    <TemplateWrapper cv={cv}>
      <div className="bg-[#0f172a] text-gray-300 min-h-[297mm] p-12 font-mono">
        {/* Header - Terminal Style */}
        <header className="mb-12 border-b border-gray-700 pb-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            <span className="text-blue-400">{'>>'}</span> {personalInfo.firstName}_{personalInfo.lastName}
          </h1>
          <p className="text-xl text-green-400"># {personalInfo.title}</p>

          <div className="mt-6 grid grid-cols-2 gap-4 text-xs text-gray-500">
            <p><span className="text-purple-400">email:</span> "{personalInfo.email}"</p>
            <p><span className="text-purple-400">location:</span> "{personalInfo.city}"</p>
            <p><span className="text-purple-400">phone:</span> "{personalInfo.phone}"</p>
            {personalInfo.website && <p><span className="text-purple-400">url:</span> "{personalInfo.website}"</p>}
          </div>
        </header>

        <div className="grid grid-cols-3 gap-12">
          <div className="col-span-2 space-y-12">
            {/* Experience */}
            <section>
              <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="text-blue-400">01.</span> {t('experience').toUpperCase()}
              </h2>
              <div className="space-y-8">
                {experiences.map((exp) => (
                  <div key={exp.id} className="border-l border-gray-700 pl-6 relative">
                    <div className="absolute -left-[5px] top-2 w-2 h-2 bg-blue-400 rounded-full" />
                    <h3 className="text-white font-bold text-lg">{exp.position}</h3>
                    <p className="text-green-400 text-sm mb-2">@ {exp.company} <span className="text-gray-600">[{exp.startDate} - {exp.current ? 'NOW' : exp.endDate}]</span></p>
                    <p className="text-sm leading-relaxed text-gray-400">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section>
              <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="text-blue-400">02.</span> {t('education').toUpperCase()}
              </h2>
              <div className="space-y-6">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="text-white font-bold">{edu.degree}</h3>
                    <p className="text-sm text-purple-400">{edu.school} | {edu.field}</p>
                    <p className="text-xs text-gray-600 mt-1">{edu.startDate} - {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-12">
            {/* Skills - Tag style */}
            <section>
              <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="text-blue-400">03.</span> {t('skills').toUpperCase()}
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill.id} className="px-2 py-1 bg-gray-800 text-xs border border-gray-700 rounded text-blue-300">
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>

            {/* Profile */}
            <section>
              <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="text-blue-400">04.</span> {t('profile').toUpperCase()}
              </h2>
              <p className="text-xs leading-relaxed text-gray-400 border-t border-gray-800 pt-4">
                {personalInfo.summary}
              </p>
            </section>
          </div>
        </div>
      </div>
    </TemplateWrapper>
  );
};

export default Tech;
