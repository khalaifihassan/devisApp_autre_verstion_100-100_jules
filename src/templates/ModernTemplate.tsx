import React from 'react';
import type { CVData } from '../types';

interface Props {
  data: CVData;
}

const ModernTemplate: React.FC<Props> = ({ data }) => {
  const { personalInfo, experiences, education, skills, languages } = data;

  return (
    <div id="cv-preview" className="bg-white shadow-lg p-8 w-[210mm] min-h-[297mm] mx-auto text-gray-800 font-sans">
      <header className="border-b-4 border-primary-600 pb-6 mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 uppercase tracking-tight">{personalInfo.fullName || 'Votre Nom'}</h1>
          <p className="text-xl text-primary-600 font-medium mt-1">{personalInfo.jobTitle || 'Votre Poste'}</p>
        </div>
        <div className="text-right text-sm text-gray-600">
          <p>{personalInfo.email}</p>
          <p>{personalInfo.phone}</p>
          <p>{personalInfo.address}</p>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2 space-y-8">
          <section>
            <h2 className="text-lg font-bold text-primary-700 uppercase border-b border-gray-200 mb-3">Profil</h2>
            <p className="text-gray-700 leading-relaxed">{personalInfo.summary || 'Décrivez votre parcours en quelques lignes...'}</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-primary-700 uppercase border-b border-gray-200 mb-3">Expériences</h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-gray-900">{exp.position} @ {exp.company}</h3>
                    <span className="text-sm text-gray-500">{exp.startDate} - {exp.current ? 'Présent' : exp.endDate}</span>
                  </div>
                  <p className="text-gray-700 mt-1 text-sm whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-primary-700 uppercase border-b border-gray-200 mb-3">Formation</h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                    <span className="text-sm text-gray-500">{edu.startDate} - {edu.endDate}</span>
                  </div>
                  <p className="text-gray-700 text-sm">{edu.school}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-lg font-bold text-primary-700 uppercase border-b border-gray-200 mb-3">Compétences</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill.id} className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-xs font-medium border border-primary-100">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-primary-700 uppercase border-b border-gray-200 mb-3">Langues</h2>
            <div className="space-y-1">
              {languages.map((lang) => (
                <div key={lang.id} className="flex justify-between text-sm">
                  <span className="font-medium">{lang.name}</span>
                  <span className="text-gray-500">{lang.level}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ModernTemplate;
