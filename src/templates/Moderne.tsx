import React from 'react';
import type { CVData } from '../types';
import { TemplateWrapper } from './TemplateWrapper';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Moderne: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experiences, education, skills, languages, theme } = data;

  return (
    <TemplateWrapper>
      <div className="flex h-full">
        {/* Sidebar */}
        <div className="w-1/3 text-white p-8 flex flex-col gap-8" style={{ backgroundColor: theme.primaryColor }}>
          <div className="flex flex-col items-center text-center">
            {personalInfo.photoUrl ? (
              <img src={personalInfo.photoUrl} alt="Profile" className="w-32 h-32 rounded-full border-4 border-slate-700 mb-4" />
            ) : (
              <div className="w-32 h-32 rounded-full bg-slate-700 mb-4 flex items-center justify-center text-3xl font-bold">
                {personalInfo.firstName[0]}{personalInfo.lastName[0]}
              </div>
            )}
            <h1 className="text-2xl font-bold">{personalInfo.firstName} {personalInfo.lastName}</h1>
            <p className="text-slate-400 font-medium">{personalInfo.jobTitle}</p>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <h2 className="text-xs uppercase tracking-widest font-bold text-slate-500 border-b border-slate-700 pb-2">Contact</h2>
            <div className="flex items-center gap-2"><Mail size={14} /> {personalInfo.email}</div>
            <div className="flex items-center gap-2"><Phone size={14} /> {personalInfo.phone}</div>
            <div className="flex items-center gap-2"><MapPin size={14} /> {personalInfo.city}, {personalInfo.address}</div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-xs uppercase tracking-widest font-bold opacity-50 border-b border-white/20 pb-2">Compétences</h2>
            {skills.map(skill => (
              <div key={skill.id} className="flex flex-col gap-1">
                <span className="text-sm">{skill.name}</span>
                <div className="h-1 bg-black/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white" style={{ width: `${(skill.level / 5) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-xs uppercase tracking-widest font-bold text-slate-500 border-b border-slate-700 pb-2">Langues</h2>
            {languages.map(lang => (
              <div key={lang.id} className="text-sm flex justify-between">
                <span>{lang.name}</span>
                <span className="text-slate-400">{lang.level}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-10 flex flex-col gap-8 bg-white">
          <section>
            <h2 className="text-xl font-bold border-b-2 pb-1 mb-4" style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}>Profil</h2>
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{personalInfo.summary}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold border-b-2 pb-1 mb-4" style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}>Expériences</h2>
            <div className="flex flex-col gap-6">
              {experiences.map(exp => (
                <div key={exp.id} className="flex flex-col">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-slate-800">{exp.position}</h3>
                    <span className="text-xs font-bold text-slate-500">{exp.startDate} - {exp.current ? 'Présent' : exp.endDate}</span>
                  </div>
                  <div className="text-sm font-medium mb-2" style={{ color: theme.primaryColor }}>{exp.company}, {exp.city}</div>
                  <p className="text-sm text-slate-600 whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold border-b-2 pb-1 mb-4" style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}>Formation</h2>
            <div className="flex flex-col gap-6">
              {education.map(edu => (
                <div key={edu.id} className="flex flex-col">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-slate-800">{edu.degree} en {edu.field}</h3>
                    <span className="text-xs font-bold text-slate-500">{edu.startDate} - {edu.endDate}</span>
                  </div>
                  <div className="text-sm font-medium mb-1" style={{ color: theme.primaryColor }}>{edu.school}, {edu.city}</div>
                  <p className="text-sm text-slate-600">{edu.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </TemplateWrapper>
  );
};
