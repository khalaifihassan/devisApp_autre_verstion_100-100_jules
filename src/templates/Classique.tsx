import React from 'react';
import type { CVData } from '../types/cv';
import { useTranslation } from 'react-i18next';

const Classique: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, educations, skills } = data;

  return (
    <div className="p-16 flex flex-col gap-8 bg-white h-full text-[#333]">
      <header className="text-center border-b-2 border-black pb-4">
        <h1 className="text-3xl font-serif font-bold uppercase tracking-widest">{personalInfo.firstName} {personalInfo.lastName}</h1>
        <div className="mt-2 text-sm">
          {personalInfo.address} • {personalInfo.phone} • {personalInfo.email}
        </div>
      </header>

      <section>
        <h2 className="font-serif font-bold uppercase border-b border-gray-300 mb-3 text-sm tracking-widest text-center">{t('experience')}</h2>
        <div className="flex flex-col gap-6">
          {experiences.map(exp => (
            <div key={exp.id}>
              <div className="flex justify-between font-bold text-sm">
                <span>{exp.position}</span>
                <span>{exp.startDate} - {exp.endDate || 'Present'}</span>
              </div>
              <div className="flex justify-between italic text-sm mb-2">
                <span>{exp.company}</span>
                <span>{exp.location}</span>
              </div>
              <p className="text-xs leading-relaxed whitespace-pre-wrap">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-serif font-bold uppercase border-b border-gray-300 mb-3 text-sm tracking-widest text-center">{t('education')}</h2>
        <div className="flex flex-col gap-4">
          {educations.map(edu => (
            <div key={edu.id}>
              <div className="flex justify-between font-bold text-sm">
                <span>{edu.degree}</span>
                <span>{edu.startDate} - {edu.endDate || 'Present'}</span>
              </div>
              <div className="flex justify-between italic text-sm">
                <span>{edu.school}</span>
                <span>{edu.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-serif font-bold uppercase border-b border-gray-300 mb-3 text-sm tracking-widest text-center">{t('skills')}</h2>
        <div className="text-xs leading-relaxed">
          <strong>Compétences: </strong>
          {skills.map((skill, index) => (
            <span key={skill.id}>{skill.name}{index < skills.length - 1 ? ', ' : ''}</span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-serif font-bold uppercase border-b border-gray-300 mb-3 text-sm tracking-widest text-center">Profil</h2>
        <p className="text-xs leading-relaxed whitespace-pre-wrap">{personalInfo.summary}</p>
      </section>
    </div>
  );
};

export default Classique;
