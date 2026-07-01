import React from 'react';
import { CVData } from '../types/cv';
import TemplateWrapper from './TemplateWrapper';
import { useTranslation } from 'react-i18next';

const Etudiant: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = data;

  return (
    <TemplateWrapper>
      <div className="p-10 font-sans">
        <div className="bg-gray-100 rounded-2xl p-8 mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-black text-gray-900 mb-2">
              {personalInfo.firstName} {personalInfo.lastName}
            </h1>
            <p className="text-xl font-medium" style={{ color: theme.primaryColor }}>{personalInfo.jobTitle}</p>
          </div>
          <div className="text-right text-sm text-gray-600 space-y-1">
            <p>{personalInfo.email}</p>
            <p>{personalInfo.phone}</p>
            <p>{personalInfo.address}</p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-8">
            <section className="mb-10">
              <h2 className="text-xl font-bold mb-4 flex items-center">
                <span className="p-2 rounded-lg bg-blue-50 mr-3">🎓</span>
                {t('education')}
              </h2>
              <div className="space-y-6 border-l-2 border-gray-100 ml-4 pl-6">
                {education.map((edu) => (
                  <div key={edu.id} className="relative">
                    <div className="absolute w-3 h-3 rounded-full bg-white border-2 -left-[31px] top-1.5" style={{ borderColor: theme.primaryColor }}></div>
                    <h3 className="font-bold text-gray-900">{edu.school}</h3>
                    <p className="text-gray-700 font-medium">{edu.degree}</p>
                    <p className="text-sm text-gray-500 mb-2">{edu.startDate} - {edu.endDate}</p>
                    <p className="text-sm text-gray-600 italic">{edu.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-xl font-bold mb-4 flex items-center">
                <span className="p-2 rounded-lg bg-green-50 mr-3">💼</span>
                {t('experience')}
              </h2>
              <div className="space-y-6 border-l-2 border-gray-100 ml-4 pl-6">
                {experiences.map((exp) => (
                  <div key={exp.id} className="relative">
                    <div className="absolute w-3 h-3 rounded-full bg-white border-2 -left-[31px] top-1.5" style={{ borderColor: theme.primaryColor }}></div>
                    <h3 className="font-bold text-gray-900">{exp.company}</h3>
                    <p className="text-gray-700 font-medium">{exp.position}</p>
                    <p className="text-sm text-gray-500">{exp.startDate} - {exp.current ? t('current') : exp.endDate}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="col-span-4">
            <section className="mb-10">
              <h2 className="text-xl font-bold mb-4">{t('summary')}</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{personalInfo.summary}</p>
            </section>

            <section className="mb-10">
              <h2 className="text-xl font-bold mb-4">{t('skills')}</h2>
              <div className="space-y-4">
                {skills.map((skill) => (
                  <div key={skill.id}>
                    <div className="flex justify-between text-xs font-bold mb-1 uppercase tracking-tighter">
                      <span>{skill.name}</span>
                      <span style={{ color: theme.primaryColor }}>{skill.level}/5</span>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className="flex-1 h-1.5 rounded-full"
                          style={{ backgroundColor: i <= skill.level ? theme.primaryColor : '#e5e7eb' }}
                        ></div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </TemplateWrapper>
  );
};

export default Etudiant;
