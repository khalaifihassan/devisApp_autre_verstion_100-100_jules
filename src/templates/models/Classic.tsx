import React from 'react';
import { CVData } from '../../types/cv';
import TemplateWrapper from '../TemplateWrapper';
import { useTranslation } from 'react-i18next';

const Classic: React.FC<{ data: CVData }> = ({ data }) => {
  const { t } = useTranslation();
  const { personalInfo, experiences, education, skills } = data;

  return (
    <TemplateWrapper>
      <div className="p-16 h-full bg-white text-black font-serif">
        <header className="text-center border-b-2 border-black pb-8 mb-8">
          <h1 className="text-4xl font-bold mb-2 uppercase tracking-tight">{personalInfo.firstName} {personalInfo.lastName}</h1>
          <div className="flex justify-center gap-6 text-xs font-medium italic">
            <span>{personalInfo.address}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.email}</span>
          </div>
        </header>

        <div className="flex flex-col gap-8">
          <section>
            <h2 className="text-base font-bold uppercase border-b border-black mb-3">{t('summary')}</h2>
            <p className="text-sm leading-relaxed text-justify">
              {personalInfo.summary}
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold uppercase border-b border-black mb-4">{t('experience')}</h2>
            <div className="flex flex-col gap-6">
              {experiences.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-sm underline">{exp.company}, {exp.location}</h3>
                    <span className="text-xs font-bold">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <p className="text-sm italic font-medium mb-2">{exp.position}</p>
                  <p className="text-xs leading-relaxed text-gray-800">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-base font-bold uppercase border-b border-black mb-4">{t('education')}</h2>
            <div className="flex flex-col gap-4">
              {education.map(edu => (
                <div key={edu.id} className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-sm underline">{edu.school}</h3>
                    <p className="text-sm italic">{edu.degree} in {edu.field}</p>
                  </div>
                  <span className="text-xs font-bold">{edu.endDate}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-base font-bold uppercase border-b border-black mb-3">{t('skills')}</h2>
            <p className="text-sm">
              <span className="font-bold">Technical Skills: </span>
              {skills.map((s, i) => (
                <span key={s.id}>{s.name}{i < skills.length - 1 ? ', ' : ''}</span>
              ))}
            </p>
          </section>
        </div>
      </div>
    </TemplateWrapper>
  );
};

export default Classic;
