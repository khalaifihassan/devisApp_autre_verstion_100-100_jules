import React from 'react';
import type { CVData } from '../types/cv';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const Moderne: React.FC<{ cv: CVData }> = ({ cv }) => {
  const { t } = useTranslation();
  const primaryColor = cv.theme.primaryColor;

  return (
    <div className="flex h-full min-h-[297mm]">
      {/* Sidebar */}
      <div className="w-1/3 bg-slate-800 text-white p-8 space-y-8">
        <div className="space-y-4">
          <h1 className="text-2xl font-bold uppercase tracking-wider">
            {cv.personalInfo.firstName} <br />
            <span style={{ color: primaryColor }}>{cv.personalInfo.lastName}</span>
          </h1>
          <p className="text-slate-400 font-medium">{cv.personalInfo.jobTitle}</p>
        </div>

        <div className="space-y-4 text-sm">
          <h2 className="text-xs uppercase font-bold text-slate-500 tracking-widest border-b border-slate-700 pb-2">Contact</h2>
          <div className="space-y-3">
            {cv.personalInfo.email && (
              <div className="flex items-center gap-3">
                <Mail size={14} style={{ color: primaryColor }} />
                <span className="break-all">{cv.personalInfo.email}</span>
              </div>
            )}
            {cv.personalInfo.phone && (
              <div className="flex items-center gap-3">
                <Phone size={14} style={{ color: primaryColor }} />
                <span>{cv.personalInfo.phone}</span>
              </div>
            )}
            {cv.personalInfo.address && (
              <div className="flex items-center gap-3">
                <MapPin size={14} style={{ color: primaryColor }} />
                <span>{cv.personalInfo.address}</span>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xs uppercase font-bold text-slate-500 tracking-widest border-b border-slate-700 pb-2">{t('skills')}</h2>
          <div className="space-y-3">
            {cv.skills.map((skill) => (
              <div key={skill.id} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>{skill.name}</span>
                </div>
                <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${(skill.level / 5) * 100}%`, backgroundColor: primaryColor }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-10 space-y-10 bg-white">
        {cv.personalInfo.summary && (
          <section className="space-y-3">
            <h2 className="text-lg font-bold uppercase tracking-tight flex items-center gap-2" style={{ color: primaryColor }}>
              <Globe size={18} /> Profil
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {cv.personalInfo.summary}
            </p>
          </section>
        )}

        <section className="space-y-6">
          <h2 className="text-lg font-bold uppercase tracking-tight border-b-2 pb-1" style={{ borderColor: primaryColor, color: primaryColor }}>
            {t('experience')}
          </h2>
          <div className="space-y-6">
            {cv.experience.map((exp) => (
              <div key={exp.id} className="space-y-2">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-slate-800">{exp.position}</h3>
                  <span className="text-xs font-bold text-slate-400 uppercase">
                    {exp.startDate} - {exp.current ? 'Présent' : exp.endDate}
                  </span>
                </div>
                <div className="text-sm font-semibold" style={{ color: primaryColor }}>{exp.company}</div>
                <p className="text-sm text-slate-600 whitespace-pre-line">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-lg font-bold uppercase tracking-tight border-b-2 pb-1" style={{ borderColor: primaryColor, color: primaryColor }}>
            {t('education')}
          </h2>
          <div className="space-y-6">
            {cv.education.map((edu) => (
              <div key={edu.id} className="space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-slate-800">{edu.degree}</h3>
                  <span className="text-xs font-bold text-slate-400 uppercase">{edu.startDate} - {edu.endDate}</span>
                </div>
                <div className="text-sm font-semibold text-slate-500">{edu.school}</div>
                <p className="text-sm text-slate-600">{edu.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
