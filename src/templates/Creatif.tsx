import React from 'react';
import type { CVData } from '../types/cv';
import { useTranslation } from 'react-i18next';

export const Creatif: React.FC<{ cv: CVData }> = ({ cv }) => {
  const { t } = useTranslation();
  const primaryColor = cv.theme.primaryColor;

  return (
    <div className="flex h-full min-h-[297mm]">
      <div className="w-[15mm]" style={{ backgroundColor: primaryColor }} />
      <div className="flex-1 p-12 space-y-10">
        <header className="flex justify-between items-start">
          <div className="space-y-2">
            <h1 className="text-6xl font-black tracking-tighter text-slate-800">
              {cv.personalInfo.firstName}<br />{cv.personalInfo.lastName}
            </h1>
            <p className="text-2xl font-bold italic text-slate-400">{cv.personalInfo.jobTitle}</p>
          </div>
          <div className="text-right text-sm font-bold text-slate-500 space-y-1">
            <p>{cv.personalInfo.email}</p>
            <p>{cv.personalInfo.phone}</p>
            <p>{cv.personalInfo.address}</p>
          </div>
        </header>

        <section className="bg-slate-50 p-6 rounded-2xl border-l-8" style={{ borderColor: primaryColor }}>
          <p className="text-lg text-slate-600 leading-relaxed italic">
            "{cv.personalInfo.summary}"
          </p>
        </section>

        <div className="grid grid-cols-2 gap-12">
          <section className="space-y-6">
            <h2 className="text-2xl font-black uppercase tracking-tight skew-x-[-10deg] inline-block px-4 py-1 text-white" style={{ backgroundColor: primaryColor }}>
              {t('experience')}
            </h2>
            <div className="space-y-8">
              {cv.experience.map((exp) => (
                <div key={exp.id} className="space-y-2 relative pl-4 border-l-2 border-slate-100">
                  <h3 className="text-lg font-bold text-slate-800">{exp.position}</h3>
                  <p className="text-sm font-black uppercase text-slate-400">{exp.company} | {exp.startDate} - {exp.endDate}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="space-y-10">
            <section className="space-y-6">
              <h2 className="text-2xl font-black uppercase tracking-tight skew-x-[-10deg] inline-block px-4 py-1 text-white" style={{ backgroundColor: primaryColor }}>
                {t('skills')}
              </h2>
              <div className="flex flex-wrap gap-3">
                {cv.skills.map((skill) => (
                  <span key={skill.id} className="px-4 py-2 bg-slate-800 text-white text-xs font-bold rounded-lg transform hover:rotate-2 transition-transform">
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl font-black uppercase tracking-tight skew-x-[-10deg] inline-block px-4 py-1 text-white" style={{ backgroundColor: primaryColor }}>
                {t('education')}
              </h2>
              <div className="space-y-4">
                {cv.education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="font-bold text-slate-800">{edu.degree}</h3>
                    <p className="text-sm text-slate-500 font-bold">{edu.school}</p>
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
