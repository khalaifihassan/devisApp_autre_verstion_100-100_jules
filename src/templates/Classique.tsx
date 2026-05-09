import React from 'react';
import type { CVData } from '../types/cv';
import { useTranslation } from 'react-i18next';

export const Classique: React.FC<{ cv: CVData }> = ({ cv }) => {
  const { t } = useTranslation();
  const primaryColor = cv.theme.primaryColor;

  return (
    <div className="p-[25mm] space-y-6 min-h-[297mm] text-[11pt] leading-snug font-serif text-black">
      <header className="text-center space-y-1 border-b-2 pb-4" style={{ borderColor: primaryColor }}>
        <h1 className="text-3xl font-bold uppercase tracking-tight">
          {cv.personalInfo.firstName} {cv.personalInfo.lastName}
        </h1>
        <div className="text-sm font-medium">
          {cv.personalInfo.address} • {cv.personalInfo.phone} • {cv.personalInfo.email}
        </div>
        <div className="text-lg font-bold italic pt-2">{cv.personalInfo.jobTitle}</div>
      </header>

      <section className="space-y-2">
        <h2 className="text-sm font-bold uppercase border-b" style={{ borderColor: primaryColor, color: primaryColor }}>Résumé</h2>
        <p className="text-justify">{cv.personalInfo.summary}</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-sm font-bold uppercase border-b" style={{ borderColor: primaryColor, color: primaryColor }}>{t('experience')}</h2>
        <div className="space-y-4">
          {cv.experience.map((exp) => (
            <div key={exp.id} className="space-y-1">
              <div className="flex justify-between font-bold">
                <span>{exp.position} — {exp.company}</span>
                <span>{exp.startDate} - {exp.endDate}</span>
              </div>
              <p className="text-justify text-slate-700 italic">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-sm font-bold uppercase border-b" style={{ borderColor: primaryColor, color: primaryColor }}>{t('education')}</h2>
        <div className="space-y-2">
          {cv.education.map((edu) => (
            <div key={edu.id} className="flex justify-between">
              <div>
                <span className="font-bold">{edu.degree}</span>, {edu.school}
              </div>
              <span className="font-bold">{edu.startDate} - {edu.endDate}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="text-sm font-bold uppercase border-b" style={{ borderColor: primaryColor, color: primaryColor }}>{t('skills')}</h2>
        <p>
          <span className="font-bold">Compétences : </span>
          {cv.skills.map((s, i) => (
            <span key={s.id}>{s.name}{i < cv.skills.length - 1 ? ', ' : ''}</span>
          ))}
        </p>
      </section>
    </div>
  );
};
