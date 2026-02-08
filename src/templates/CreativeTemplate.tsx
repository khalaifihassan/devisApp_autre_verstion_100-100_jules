import React from 'react';
import type { CVData } from '../types';

interface Props {
  data: CVData;
}

const CreativeTemplate: React.FC<Props> = ({ data }) => {
  const { personalInfo, experiences, education, skills } = data;

  return (
    <div id="cv-preview" className="bg-slate-900 w-[210mm] min-h-[297mm] mx-auto text-white font-sans overflow-hidden">
      <div className="flex h-full min-h-[297mm]">
        {/* Sidebar */}
        <div className="w-1/3 bg-indigo-600 p-8 flex flex-col gap-8">
          <div className="flex flex-col items-center text-center">
            {personalInfo.photoUrl ? (
              <img src={personalInfo.photoUrl} alt={personalInfo.fullName} className="w-32 h-32 rounded-full border-4 border-white mb-4 object-cover" />
            ) : (
              <div className="w-32 h-32 rounded-full bg-indigo-400 border-4 border-white mb-4 flex items-center justify-center text-4xl font-bold">
                {personalInfo.fullName?.charAt(0) || 'C'}
              </div>
            )}
            <h1 className="text-2xl font-black uppercase tracking-tight">{personalInfo.fullName || 'Nom'}</h1>
            <p className="text-indigo-200 font-medium">{personalInfo.jobTitle}</p>
          </div>

          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4 border-b border-indigo-400 pb-1">Contact</h2>
            <div className="text-xs space-y-2">
              <p className="flex flex-col">
                <span className="text-indigo-300 uppercase font-bold text-[10px]">Email</span>
                <span>{personalInfo.email}</span>
              </p>
              <p className="flex flex-col">
                <span className="text-indigo-300 uppercase font-bold text-[10px]">Téléphone</span>
                <span>{personalInfo.phone}</span>
              </p>
              <p className="flex flex-col">
                <span className="text-indigo-300 uppercase font-bold text-[10px]">Localisation</span>
                <span>{personalInfo.address}</span>
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4 border-b border-indigo-400 pb-1">Compétences</h2>
            <div className="space-y-3">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <div className="flex justify-between text-[10px] uppercase font-bold mb-1">
                    <span>{skill.name}</span>
                    <span>{skill.level}/5</span>
                  </div>
                  <div className="w-full bg-indigo-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-white h-full" style={{ width: `${(skill.level / 5) * 100}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Main Content */}
        <div className="w-2/3 bg-white text-slate-800 p-10 space-y-10">
          <section>
            <h2 className="text-2xl font-black text-indigo-600 uppercase italic mb-4">À propos</h2>
            <p className="text-sm leading-relaxed text-slate-600 italic">"{personalInfo.summary}"</p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-indigo-600 uppercase italic mb-4">Expérience</h2>
            <div className="space-y-6 relative border-l-2 border-indigo-100 pl-6">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative">
                  <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-indigo-600"></div>
                  <div className="text-lg font-bold text-slate-900">{exp.position}</div>
                  <div className="text-indigo-500 font-bold text-sm uppercase">{exp.company} | {exp.startDate} - {exp.current ? 'Présent' : exp.endDate}</div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black text-indigo-600 uppercase italic mb-4">Éducation</h2>
            <div className="grid grid-cols-1 gap-4">
              {education.map((edu) => (
                <div key={edu.id} className="bg-indigo-50 p-4 rounded-lg">
                  <div className="font-bold text-slate-900">{edu.degree}</div>
                  <div className="text-indigo-600 text-sm">{edu.school}</div>
                  <div className="text-xs text-slate-500 mt-1">{edu.startDate} - {edu.endDate}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CreativeTemplate;
