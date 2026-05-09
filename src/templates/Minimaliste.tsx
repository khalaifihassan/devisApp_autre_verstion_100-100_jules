import React from 'react';
import type { CVData } from '../types/cv';
import { useTranslation } from 'react-i18next';

export const Minimaliste: React.FC<{ cv: CVData }> = ({ cv }) => {
  const { t } = useTranslation();
  const primaryColor = cv.theme.primaryColor;

  return (
    <div className="p-16 space-y-12 min-h-[297mm]">
      <header className="space-y-4">
        <h1 className="text-5xl font-light tracking-tighter text-slate-900">
          {(cv.personalInfo.firstName || '').toUpperCase()} <span className="font-bold">{(cv.personalInfo.lastName || '').toUpperCase()}</span>
        </h1>
        <p className="text-lg tracking-[0.2em] uppercase text-slate-500 font-medium" style={{ color: primaryColor }}>
          {cv.personalInfo.jobTitle}
        </p>
        <div className="pt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400 uppercase font-bold tracking-widest">
          <span>{cv.personalInfo.email}</span>
          <span>{cv.personalInfo.phone}</span>
          <span>{cv.personalInfo.address}</span>
        </div>
      </header>

      <section className="space-y-4">
        <p className="text-base text-slate-600 leading-loose max-w-2xl">
          {cv.personalInfo.summary}
        </p>
      </section>

      <div className="space-y-12">
        <section className="grid grid-cols-4 gap-8">
          <h2 className="text-xs uppercase font-black tracking-widest text-slate-300 pt-1">{t('experience')}</h2>
          <div className="col-span-3 space-y-10">
            {cv.experience.map((exp) => (
              <div key={exp.id} className="group space-y-2">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors" style={{ color: primaryColor }}>{exp.position}</h3>
                  <span className="text-xs font-medium text-slate-400">{exp.startDate} — {exp.current ? 'Présent' : exp.endDate}</span>
                </div>
                <div className="text-sm font-black uppercase tracking-wider text-slate-800">{exp.company}</div>
                <p className="text-sm text-slate-500 leading-relaxed whitespace-pre-line">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-4 gap-8">
          <h2 className="text-xs uppercase font-black tracking-widest text-slate-300 pt-1">{t('education')}</h2>
          <div className="col-span-3 space-y-8">
            {cv.education.map((edu) => (
              <div key={edu.id} className="space-y-1">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-base font-bold text-slate-800">{edu.degree}</h3>
                  <span className="text-xs font-medium text-slate-400">{edu.startDate} — {edu.endDate}</span>
                </div>
                <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">{edu.school}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-4 gap-8">
          <h2 className="text-xs uppercase font-black tracking-widest text-slate-300 pt-1">{t('skills')}</h2>
          <div className="col-span-3 flex flex-wrap gap-x-8 gap-y-4">
            {cv.skills.map((skill) => (
              <div key={skill.id} className="flex flex-col gap-1">
                <span className="text-sm font-bold text-slate-800">{skill.name}</span>
                <div className="w-12 h-[2px]" style={{ backgroundColor: primaryColor }} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
