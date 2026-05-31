import React from 'react';
import type { CVData } from '../types/cv';
import { useTranslation } from 'react-i18next';

const Etudiant: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, educations, skills, theme } = data;

  return (
    <div className="p-10 flex flex-col gap-6 bg-white h-full">
      <header className="flex items-center gap-8 border-b pb-6">
        <div className="w-24 h-24 rounded-full bg-gray-200 flex-shrink-0" />
        <div className="flex-1">
          <h1 className="text-3xl font-bold" style={{ color: theme.primaryColor }}>{personalInfo.firstName} {personalInfo.lastName}</h1>
          <p className="text-lg text-gray-600 font-medium">{personalInfo.title}</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500">
             <span>{personalInfo.email}</span>
             <span>{personalInfo.phone}</span>
             <span>{personalInfo.address}</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-8 flex-1">
        <div className="col-span-1 flex flex-col gap-6">
           <section>
             <h2 className="text-sm font-black uppercase tracking-widest mb-3 border-l-4 pl-2" style={{ borderLeftColor: theme.primaryColor }}>{t('skills')}</h2>
             <div className="flex flex-col gap-2">
               {skills.map(skill => (
                 <div key={skill.id} className="text-sm">
                   <p className="font-medium">{skill.name}</p>
                   <div className="flex gap-1 mt-1">
                     {[1,2,3,4,5].map(i => (
                       <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= skill.level ? '' : 'bg-gray-100'}`} style={{ backgroundColor: i <= skill.level ? theme.primaryColor : undefined }} />
                     ))}
                   </div>
                 </div>
               ))}
             </div>
           </section>

           <section>
             <h2 className="text-sm font-black uppercase tracking-widest mb-3 border-l-4 pl-2" style={{ borderLeftColor: theme.primaryColor }}>Profil</h2>
             <p className="text-xs leading-relaxed text-gray-600 whitespace-pre-wrap">{personalInfo.summary}</p>
           </section>
        </div>

        <div className="col-span-2 flex flex-col gap-6">
           <section>
             <h2 className="text-sm font-black uppercase tracking-widest mb-3 border-l-4 pl-2" style={{ borderLeftColor: theme.primaryColor }}>{t('education')}</h2>
             <div className="flex flex-col gap-4">
               {educations.map(edu => (
                 <div key={edu.id}>
                   <h3 className="text-sm font-bold">{edu.degree}</h3>
                   <p className="text-xs text-gray-500">{edu.school} | {edu.startDate} - {edu.endDate || 'Present'}</p>
                   <p className="text-xs text-gray-600 mt-1 whitespace-pre-wrap">{edu.description}</p>
                 </div>
               ))}
             </div>
           </section>

           <section>
             <h2 className="text-sm font-black uppercase tracking-widest mb-3 border-l-4 pl-2" style={{ borderLeftColor: theme.primaryColor }}>{t('experience')}</h2>
             <div className="flex flex-col gap-6">
               {experiences.map(exp => (
                 <div key={exp.id}>
                   <h3 className="text-sm font-bold">{exp.position}</h3>
                   <p className="text-xs text-gray-500 font-medium">{exp.company} • {exp.startDate} - {exp.endDate || 'Present'}</p>
                   <p className="text-xs text-gray-600 mt-2 whitespace-pre-wrap">{exp.description}</p>
                 </div>
               ))}
             </div>
           </section>
        </div>
      </div>
    </div>
  );
};

export default Etudiant;
