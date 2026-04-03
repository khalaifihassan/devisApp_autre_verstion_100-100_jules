import React from 'react';
import type { CVData } from '../types';
import { TemplateWrapper } from './TemplateWrapper';

export const Etudiant: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experiences, education, skills, hobbies } = data;

  return (
    <TemplateWrapper>
      <div className="p-10 flex flex-col h-full bg-white font-sans text-slate-800">
        <header className="flex justify-between items-start border-b-2 border-orange-500 pb-8">
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-slate-900">{personalInfo.firstName} {personalInfo.lastName}</h1>
            <p className="text-xl text-orange-600 font-medium mt-1">{personalInfo.jobTitle}</p>
            <div className="mt-4 flex flex-col gap-1 text-sm text-slate-500">
              <p>{personalInfo.email} • {personalInfo.phone}</p>
              <p>{personalInfo.address}, {personalInfo.city}</p>
            </div>
          </div>
          {personalInfo.photoUrl && (
            <img src={personalInfo.photoUrl} alt="Profil" className="w-24 h-32 object-cover rounded shadow-md border-2 border-white" />
          )}
        </header>

        <div className="mt-10 grid grid-cols-3 gap-10 flex-1">
          <div className="col-span-2 flex flex-col gap-8">
            <section>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
                <span className="w-1.5 h-6 bg-orange-500"></span> Formation
              </h2>
              <div className="flex flex-col gap-6">
                {education.map(edu => (
                  <div key={edu.id}>
                    <h3 className="font-bold text-slate-800">{edu.degree}</h3>
                    <div className="flex justify-between text-sm italic text-slate-500">
                      <span>{edu.school}, {edu.city}</span>
                      <span>{edu.startDate} - {edu.endDate}</span>
                    </div>
                    <p className="text-sm mt-2 text-slate-600">{edu.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
                <span className="w-1.5 h-6 bg-orange-500"></span> Expérience & Stages
              </h2>
              <div className="flex flex-col gap-6">
                {experiences.map(exp => (
                  <div key={exp.id}>
                    <h3 className="font-bold text-slate-800">{exp.position}</h3>
                    <div className="flex justify-between text-sm font-medium text-orange-600/80">
                      <span>{exp.company}</span>
                      <span>{exp.startDate} - {exp.endDate}</span>
                    </div>
                    <p className="text-sm mt-2 text-slate-600 leading-snug">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="col-span-1 flex flex-col gap-8">
            <section>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
                <span className="w-1.5 h-6 bg-orange-500"></span> Profil
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{personalInfo.summary}</p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
                <span className="w-1.5 h-6 bg-orange-500"></span> Compétences
              </h2>
              <div className="flex flex-col gap-2">
                {skills.map(skill => (
                  <div key={skill.id} className="text-sm flex justify-between items-center">
                    <span>{skill.name}</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className={`w-2 h-2 rounded-full ${i <= skill.level ? 'bg-orange-500' : 'bg-slate-200'}`}></div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
                <span className="w-1.5 h-6 bg-orange-500"></span> Centres d'intérêt
              </h2>
              <div className="flex flex-wrap gap-2">
                {hobbies.map((hobby, i) => (
                  <span key={i} className="text-sm px-2 py-1 bg-slate-100 rounded text-slate-600">{hobby}</span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </TemplateWrapper>
  );
};
