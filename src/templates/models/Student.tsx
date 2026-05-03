import React from 'react';
import { CVData } from '../../types/cv';
import TemplateWrapper from '../TemplateWrapper';
import { useTranslation } from 'react-i18next';

const Student: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills, theme } = data;

  return (
    <TemplateWrapper>
      <div className="p-10 flex flex-col gap-8 h-full bg-white">
        <div className="flex items-center gap-8 border-b-2 pb-8" style={{ borderColor: theme.primaryColor }}>
           {personalInfo.photoUrl && (
            <img src={personalInfo.photoUrl} alt="Student" className="w-24 h-24 rounded-lg object-cover shadow-md" />
          )}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{personalInfo.firstName} {personalInfo.lastName}</h1>
            <p className="text-lg font-medium mt-1" style={{ color: theme.primaryColor }}>{personalInfo.jobTitle}</p>
            <div className="flex gap-4 mt-3 text-sm text-gray-500">
              <span>{personalInfo.email}</span>
              <span>{personalInfo.phone}</span>
              <span>{personalInfo.address}</span>
            </div>
          </div>
        </div>

        <section>
          <h2 className="text-sm font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
            <span className="w-8 h-px bg-gray-300"></span>
            {t('summary')}
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed pl-10">
            {personalInfo.summary}
          </p>
        </section>

        <div className="grid grid-cols-1 gap-8">
           <section>
            <h2 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2 text-blue-600">
               <span className="w-8 h-px bg-blue-200"></span>
               {t('education')}
            </h2>
            <div className="flex flex-col gap-6 pl-10">
              {education.map(edu => (
                <div key={edu.id} className="relative">
                  <div className="absolute -left-[41px] top-1.5 w-2 h-2 rounded-full bg-blue-600" />
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-gray-800">{edu.degree}</h3>
                    <span className="text-xs font-medium text-gray-400">{edu.startDate} - {edu.endDate}</span>
                  </div>
                  <p className="text-sm text-gray-600">{edu.school}</p>
                  <p className="text-xs text-gray-500 mt-2 leading-relaxed">{edu.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-8 h-px bg-gray-300"></span>
              {t('experience')}
            </h2>
            <div className="flex flex-col gap-6 pl-10">
              {experiences.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-gray-800">{exp.position}</h3>
                    <span className="text-xs font-medium text-gray-400">{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <p className="text-sm font-medium" style={{ color: theme.primaryColor }}>{exp.company}</p>
                  <p className="text-xs text-gray-500 mt-2 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-8 h-px bg-gray-300"></span>
              {t('skills')}
            </h2>
            <div className="flex flex-wrap gap-3 pl-10">
              {skills.map(skill => (
                <span key={skill.id} className="px-3 py-1 bg-gray-100 rounded text-xs font-medium text-gray-600">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </TemplateWrapper>
  );
};

export default Student;
