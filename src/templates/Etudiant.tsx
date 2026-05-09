import React from 'react';
import type { CVData } from '../types/cv';
import { useTranslation } from 'react-i18next';
import { GraduationCap } from 'lucide-react';

export const Etudiant: React.FC<{ cv: CVData }> = ({ cv }) => {
  const { t } = useTranslation();
  const primaryColor = cv.theme.primaryColor;

  return (
    <div className="p-10 space-y-8 min-h-[297mm] bg-slate-50">
      <header className="bg-white p-8 rounded-3xl shadow-sm flex justify-between items-center border border-slate-100">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-slate-800">{cv.personalInfo.firstName} {cv.personalInfo.lastName}</h1>
          <p className="text-blue-600 font-bold flex items-center gap-2">
            <GraduationCap size={20} /> {cv.personalInfo.jobTitle || 'Étudiant'}
          </p>
        </div>
        <div className="text-right text-xs text-slate-500 font-medium space-y-1">
          <p>{cv.personalInfo.email}</p>
          <p>{cv.personalInfo.phone}</p>
          <p>{cv.personalInfo.address}</p>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-4 space-y-8">
          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-4">
            <h2 className="text-sm font-black uppercase tracking-widest text-slate-400">{t('education')}</h2>
            <div className="space-y-6">
              {cv.education.map((edu) => (
                <div key={edu.id} className="space-y-1">
                  <p className="text-xs font-bold text-slate-400">{edu.startDate} - {edu.endDate}</p>
                  <h3 className="text-sm font-bold text-slate-800">{edu.degree}</h3>
                  <p className="text-xs text-slate-500 font-bold">{edu.school}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-4">
            <h2 className="text-sm font-black uppercase tracking-widest text-slate-400">{t('skills')}</h2>
            <div className="space-y-3">
              {cv.skills.map((skill) => (
                <div key={skill.id} className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold uppercase text-slate-400">
                    <span>{skill.name}</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(skill.level / 5) * 100}%`, backgroundColor: primaryColor }} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-8 space-y-8">
          <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-4">
            <h2 className="text-sm font-black uppercase tracking-widest text-slate-400">À propos</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{cv.personalInfo.summary}</p>
          </section>

          <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
            <h2 className="text-sm font-black uppercase tracking-widest text-slate-400">{t('experience')}</h2>
            <div className="space-y-8">
              {cv.experience.map((exp) => (
                <div key={exp.id} className="flex gap-4">
                  <div className="w-1 bg-slate-100 rounded-full" />
                  <div className="space-y-2">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-slate-800">{exp.position}</h3>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">{exp.startDate} - {exp.endDate}</span>
                    </div>
                    <p className="text-xs font-bold" style={{ color: primaryColor }}>{exp.company}</p>
                    <p className="text-xs text-slate-500 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
