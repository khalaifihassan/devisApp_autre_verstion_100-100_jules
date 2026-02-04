import React from 'react';
import type { TemplateProps } from './TemplateProps';
import { useTranslation } from 'react-i18next';

const ModernTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, educations, skills, theme } = data;

  return (
    <div className="flex h-full min-h-[1123px] bg-white text-gray-800 font-sans">
      {/* Sidebar */}
      <div
        className="w-1/3 p-8 text-white"
        style={{ backgroundColor: theme.primaryColor }}
      >
        <div className="mb-8">
          {personalInfo.photoUrl && (
            <img
              src={personalInfo.photoUrl}
              alt="Profile"
              className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-white/20 object-cover"
            />
          )}
          <h1 className="text-2xl font-bold text-center">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <p className="text-center opacity-90">{personalInfo.jobTitle}</p>
        </div>

        <div className="space-y-6">
          <section>
            <h2 className="text-lg font-bold border-b border-white/20 mb-3">Contact</h2>
            <div className="text-sm space-y-2">
              <p>{personalInfo.phone}</p>
              <p>{personalInfo.email}</p>
              <p>{personalInfo.city}, {personalInfo.country}</p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold border-b border-white/20 mb-3">{t('skills')}</h2>
            <div className="space-y-3">
              {skills.map(skill => (
                <div key={skill.id}>
                  <p className="text-xs mb-1">{skill.name}</p>
                  <div className="w-full bg-white/20 h-1.5 rounded-full">
                    <div
                      className="bg-white h-full rounded-full"
                      style={{ width: `${(skill.level / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-10">
        <section className="mb-8">
          <h2 className="text-xl font-bold uppercase tracking-wider mb-4" style={{ color: theme.primaryColor }}>Profil</h2>
          <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold uppercase tracking-wider mb-4" style={{ color: theme.primaryColor }}>{t('experience')}</h2>
          <div className="space-y-6">
            {experiences.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-lg">{exp.position}</h3>
                  <span className="text-sm text-gray-500 italic">{exp.startDate} - {exp.endDate}</span>
                </div>
                <p className="font-medium text-gray-600 mb-2">{exp.company}, {exp.location}</p>
                <p className="text-sm text-gray-700 whitespace-pre-wrap">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold uppercase tracking-wider mb-4" style={{ color: theme.primaryColor }}>{t('education')}</h2>
          <div className="space-y-4">
            {educations.map(edu => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold">{edu.degree}</h3>
                  <span className="text-sm text-gray-500">{edu.startDate} - {edu.endDate}</span>
                </div>
                <p className="text-gray-600">{edu.school}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ModernTemplate;
