import React from 'react';
import { useTranslation } from 'react-i18next';
import { CVData } from '../types/cv';
import TemplateWrapper from './TemplateWrapper';

interface TemplateProps {
  cv: CVData;
}

const Creatif: React.FC<TemplateProps> = ({ cv }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = cv;

  return (
    <TemplateWrapper cv={cv}>
      <div className="flex h-full min-h-[297mm] bg-gray-50">
        {/* Main Content */}
        <div className="w-2/3 p-12 bg-white relative">
          <div
            className="absolute top-0 left-0 w-2 h-full"
            style={{ backgroundColor: theme.primaryColor }}
          />

          <header className="mb-12">
            <h1 className="text-5xl font-black text-gray-900 mb-2 tracking-tighter">
              {personalInfo.firstName} <br />
              <span style={{ color: theme.primaryColor }}>{personalInfo.lastName}</span>
            </h1>
            <p className="text-xl font-bold text-gray-400 uppercase tracking-widest">
              {personalInfo.title}
            </p>
          </header>

          <section className="mb-12">
            <h2 className="text-2xl font-black mb-6 flex items-center gap-4">
              <span className="w-8 h-1 bg-gray-900" />
              {t('experience').toUpperCase()}
            </h2>
            <div className="space-y-10 border-l-2 border-gray-100 ml-4 pl-8 relative">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative">
                  <div
                    className="absolute -left-[41px] top-1 w-4 h-4 rounded-full border-4 border-white"
                    style={{ backgroundColor: theme.primaryColor }}
                  />
                  <span className="text-xs font-black text-gray-300 uppercase tracking-widest mb-2 block">
                    {exp.startDate} - {exp.current ? t('present') : exp.endDate}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-sm font-bold mb-3" style={{ color: theme.primaryColor }}>{exp.company}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-6 flex items-center gap-4">
              <span className="w-8 h-1 bg-gray-900" />
              {t('education').toUpperCase()}
            </h2>
            <div className="grid grid-cols-2 gap-8">
              {education.map((edu) => (
                <div key={edu.id} className="p-4 bg-gray-50 rounded-lg border-t-4" style={{ borderColor: theme.primaryColor }}>
                  <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                  <p className="text-xs font-bold text-gray-400 mb-2">{edu.school}</p>
                  <p className="text-xs text-gray-500">{edu.startDate} - {edu.endDate}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="w-1/3 p-8 bg-gray-900 text-white">
          {personalInfo.photoUrl && (
            <div className="mb-8 overflow-hidden rounded-2xl rotate-3 hover:rotate-0 transition-transform duration-500 shadow-2xl">
              <img src={personalInfo.photoUrl} alt="Profile" className="w-full h-auto object-cover" />
            </div>
          )}

          <div className="mb-10">
            <h2 className="text-xs font-black text-gray-500 uppercase tracking-[0.3em] mb-6">{t('contact')}</h2>
            <div className="space-y-4 text-sm font-medium">
              <div className="flex flex-col">
                <span className="text-gray-500 text-[10px] uppercase">{t('email')}</span>
                <span>{personalInfo.email}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-500 text-[10px] uppercase">{t('phone')}</span>
                <span>{personalInfo.phone}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-500 text-[10px] uppercase">{t('address')}</span>
                <span>{personalInfo.city}, {personalInfo.postalCode}</span>
              </div>
            </div>
          </div>

          <div className="mb-10">
            <h2 className="text-xs font-black text-gray-500 uppercase tracking-[0.3em] mb-6">{t('skills')}</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="px-3 py-1 bg-white/10 rounded-full text-xs font-bold"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-black text-gray-500 uppercase tracking-[0.3em] mb-6">{t('profile')}</h2>
            <p className="text-sm text-gray-400 leading-relaxed italic">
              {personalInfo.summary}
            </p>
          </div>
        </div>
      </div>
    </TemplateWrapper>
  );
};

export default Creatif;
