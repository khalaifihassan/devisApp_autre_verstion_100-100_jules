import React from 'react';
import type { CVData } from '../types/cv';
import { useTranslation } from 'react-i18next';

export const Professionnel: React.FC<{ cv: CVData }> = ({ cv }) => {
  const { t } = useTranslation();
  const primaryColor = cv.theme.primaryColor;

  return (
    <div className="p-12 space-y-8 min-h-[297mm]">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold uppercase tracking-tighter" style={{ color: primaryColor }}>
          {cv.personalInfo.firstName} {cv.personalInfo.lastName}
        </h1>
        <div className="flex justify-center items-center gap-4 text-sm text-slate-500 font-medium">
          <span>{cv.personalInfo.email}</span>
          <span className="w-1 h-1 bg-slate-300 rounded-full" />
          <span>{cv.personalInfo.phone}</span>
          <span className="w-1 h-1 bg-slate-300 rounded-full" />
          <span>{cv.personalInfo.address}</span>
        </div>
        <div className="text-xl font-bold text-slate-700 uppercase tracking-widest border-y py-2">
          {cv.personalInfo.jobTitle}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-10">
        {/* Left Column */}
        <div className="col-span-2 space-y-8">
          <section className="space-y-4">
            <h2 className="text-lg font-bold border-b-2 pb-1 uppercase tracking-wider" style={{ borderColor: primaryColor }}>
              {t('experience')}
            </h2>
            <div className="space-y-6">
              {cv.experience.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-base font-bold text-slate-800">{exp.position}</h3>
                    <span className="text-xs font-bold text-slate-500 uppercase">{exp.startDate} — {exp.current ? 'Présent' : exp.endDate}</span>
                  </div>
                  <div className="text-sm font-bold" style={{ color: primaryColor }}>{exp.company}, {exp.location}</div>
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-bold border-b-2 pb-1 uppercase tracking-wider" style={{ borderColor: primaryColor }}>
              {t('education')}
            </h2>
            <div className="space-y-4">
              {cv.education.map((edu) => (
                <div key={edu.id} className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-base font-bold text-slate-800">{edu.degree}</h3>
                    <span className="text-xs font-bold text-slate-500 uppercase">{edu.startDate} — {edu.endDate}</span>
                  </div>
                  <div className="text-sm font-bold text-slate-500">{edu.school}</div>
                  <p className="text-sm text-slate-600 italic">{edu.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="text-lg font-bold border-b-2 pb-1 uppercase tracking-wider" style={{ borderColor: primaryColor }}>
              Profil
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {cv.personalInfo.summary}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-bold border-b-2 pb-1 uppercase tracking-wider" style={{ borderColor: primaryColor }}>
              {t('skills')}
            </h2>
            <div className="flex flex-wrap gap-2">
              {cv.skills.map((skill) => (
                <span
                  key={skill.id}
                  className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700"
                  style={{ borderLeft: `3px solid ${primaryColor}` }}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
