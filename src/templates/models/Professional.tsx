import React from 'react';
import { CVData } from '../../types/cv';
import TemplateWrapper from '../TemplateWrapper';
import { useTranslation } from 'react-i18next';

interface TemplateProps {
  data: CVData;
}

const Professional: React.FC<TemplateProps> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = data;

  return (
    <TemplateWrapper>
      <div className="p-12 flex flex-col gap-8 h-full bg-white text-gray-900">
        {/* Header */}
        <header className="border-b-4 pb-6 flex justify-between items-end" style={{ borderColor: theme.primaryColor }}>
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter" style={{ color: theme.primaryColor }}>
              {personalInfo.firstName} {personalInfo.lastName}
            </h1>
            <p className="text-xl font-medium text-gray-600 mt-1 uppercase tracking-widest">{personalInfo.jobTitle}</p>
          </div>
          <div className="text-right text-sm text-gray-500">
            <p>{personalInfo.email}</p>
            <p>{personalInfo.phone}</p>
            <p>{personalInfo.address}</p>
          </div>
        </header>

        {/* Profile */}
        <section>
          <h2 className="text-lg font-bold uppercase mb-2 border-b border-gray-200">{t('summary')}</h2>
          <p className="text-sm text-gray-700 leading-normal italic">"{personalInfo.summary}"</p>
        </section>

        <div className="grid grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="col-span-2 flex flex-col gap-8">
            <section>
              <h2 className="text-lg font-bold uppercase mb-4 border-b border-gray-200">{t('experience')}</h2>
              <div className="flex flex-col gap-6">
                {experiences.map(exp => (
                  <div key={exp.id} className="relative pl-4 border-l-2" style={{ borderColor: theme.primaryColor }}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-base uppercase">{exp.position}</h3>
                      <span className="text-xs font-bold text-gray-500">{exp.startDate} - {exp.current ? 'PRESENT' : exp.endDate}</span>
                    </div>
                    <p className="text-sm font-bold" style={{ color: theme.primaryColor }}>{exp.company} | {exp.location}</p>
                    <p className="text-xs text-gray-600 mt-2 text-justify">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Column */}
          <div className="col-span-1 flex flex-col gap-8">
            <section>
              <h2 className="text-lg font-bold uppercase mb-4 border-b border-gray-200">{t('skills')}</h2>
              <ul className="flex flex-col gap-2">
                {skills.map(skill => (
                  <li key={skill.id} className="flex justify-between items-center text-sm">
                    <span className="font-medium">{skill.name}</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(i => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full ${i <= skill.level ? '' : 'bg-gray-200'}`}
                          style={{ backgroundColor: i <= skill.level ? theme.primaryColor : undefined }}
                        />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold uppercase mb-4 border-b border-gray-200">{t('education')}</h2>
              <div className="flex flex-col gap-4">
                {education.map(edu => (
                  <div key={edu.id}>
                    <h3 className="font-bold text-sm uppercase">{edu.degree}</h3>
                    <p className="text-xs text-gray-600">{edu.school}</p>
                    <p className="text-xs font-medium mt-1">{edu.startDate} - {edu.endDate}</p>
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

export default Professional;
