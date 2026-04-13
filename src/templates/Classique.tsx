import type { CVData } from '../types/cv';
import { TemplateWrapper } from './TemplateWrapper';

export const Classique = ({ data }: { data: CVData }) => {
  const { personalInfo, experiences, educations, skills } = data;

  return (
    <TemplateWrapper data={data}>
      <div className="p-16 text-gray-900 font-serif leading-normal">
        <header className="text-center mb-10 border-b pb-8">
          <h1 className="text-3xl font-bold mb-3 uppercase tracking-wider">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <div className="text-sm space-x-4 italic text-gray-600">
            <span>{personalInfo.address}, {personalInfo.city}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.email}</span>
          </div>
          {personalInfo.jobTitle && (
            <div className="mt-4 font-bold text-lg uppercase tracking-widest text-gray-800">
              {personalInfo.jobTitle}
            </div>
          )}
        </header>

        <section className="mb-8">
          <h2 className="text-base font-bold uppercase border-b mb-4 pb-1">Profil</h2>
          <p className="text-[13px] text-justify leading-relaxed">{personalInfo.summary}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-base font-bold uppercase border-b mb-4 pb-1">Expériences Professionnelles</h2>
          <div className="space-y-6">
            {experiences.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-[14px]">{exp.company.toUpperCase()} — {exp.location}</h3>
                  <span className="text-[12px] italic">{exp.startDate} – {exp.endDate}</span>
                </div>
                <p className="font-bold italic text-[13px] mb-2">{exp.position}</p>
                <p className="text-[13px] text-gray-700 whitespace-pre-line leading-relaxed pl-4">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-base font-bold uppercase border-b mb-4 pb-1">Formation</h2>
          <div className="space-y-4">
            {educations.map(edu => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-[14px]">{edu.school.toUpperCase()} — {edu.location}</h3>
                  <span className="text-[12px] italic">{edu.startDate} – {edu.endDate}</span>
                </div>
                <p className="text-[13px]">{edu.degree} en {edu.field}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-base font-bold uppercase border-b mb-4 pb-1">Compétences</h2>
          <div className="text-[13px]">
            <span className="font-bold">Expertise technique : </span>
            {skills.map((skill, i) => (
              <span key={skill.id}>
                {skill.name}{i < skills.length - 1 ? ', ' : ''}
              </span>
            ))}
          </div>
        </section>
      </div>
    </TemplateWrapper>
  );
};
