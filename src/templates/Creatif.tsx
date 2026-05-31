import React from 'react';
import type { CVData } from '../types/cv';
import { useTranslation } from 'react-i18next';

const Creatif: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, educations, skills, theme } = data;

  return (
    <div className="flex h-full bg-white">
      <div className="w-16 h-full flex flex-col items-center py-10 gap-8" style={{ backgroundColor: theme.primaryColor }}>
         <div className="text-white transform -rotate-90 whitespace-nowrap text-2xl font-black uppercase tracking-widest mt-20">
           {personalInfo.firstName} {personalInfo.lastName}
         </div>
      </div>

      <div className="flex-1 flex flex-col">
        <header className="p-12 border-b-8" style={{ borderColor: theme.primaryColor }}>
          <h1 className="text-5xl font-black tracking-tighter uppercase">{personalInfo.title}</h1>
          <div className="mt-6 flex gap-6 text-sm font-bold text-gray-400">
             <span>{personalInfo.email}</span>
             <span>•</span>
             <span>{personalInfo.phone}</span>
             <span>•</span>
             <span>{personalInfo.address}</span>
          </div>
        </header>

        <div className="flex-1 p-12 grid grid-cols-2 gap-12 overflow-y-auto">
          <div className="flex flex-col gap-10">
            <section>
              <h2 className="text-2xl font-black uppercase mb-6 italic" style={{ color: theme.primaryColor }}>Profil</h2>
              <p className="text-sm leading-relaxed text-gray-700 whitespace-pre-wrap">{personalInfo.summary}</p>
            </section>

            <section>
              <h2 className="text-2xl font-black uppercase mb-6 italic" style={{ color: theme.primaryColor }}>{t('experience')}</h2>
              <div className="flex flex-col gap-8">
                {experiences.map((exp) => (
                  <div key={exp.id} className="relative pl-6 border-l-2" style={{ borderColor: theme.primaryColor }}>
                    <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full" style={{ backgroundColor: theme.primaryColor }} />
                    <h3 className="font-bold text-lg leading-none">{exp.position}</h3>
                    <p className="text-sm font-bold text-gray-500 mt-1 mb-2">{exp.company} | {exp.startDate} - {exp.endDate || 'Present'}</p>
                    <p className="text-xs text-gray-600 leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="flex flex-col gap-10">
            <section>
               <h2 className="text-2xl font-black uppercase mb-6 italic" style={{ color: theme.primaryColor }}>{t('skills')}</h2>
               <div className="flex flex-wrap gap-2">
                 {skills.map((skill) => (
                   <span key={skill.id} className="px-3 py-1 text-xs font-bold text-white uppercase tracking-wider rounded-sm" style={{ backgroundColor: theme.primaryColor }}>
                     {skill.name}
                   </span>
                 ))}
               </div>
            </section>

            <section>
               <h2 className="text-2xl font-black uppercase mb-6 italic" style={{ color: theme.primaryColor }}>{t('education')}</h2>
               <div className="flex flex-col gap-6">
                 {educations.map((edu) => (
                   <div key={edu.id}>
                     <h3 className="font-bold">{edu.degree}</h3>
                     <p className="text-sm text-gray-600 font-medium">{edu.school}</p>
                     <p className="text-xs text-gray-400 mt-1">{edu.startDate} - {edu.endDate || 'Present'}</p>
                   </div>
                 ))}
               </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Creatif;
