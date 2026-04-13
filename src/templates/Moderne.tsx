import type { CVData } from '../types/cv';
import { TemplateWrapper } from './TemplateWrapper';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Moderne = ({ data }: { data: CVData }) => {
  const { personalInfo, experiences, educations, skills, theme } = data;

  return (
    <TemplateWrapper data={data}>
      <div className="flex h-full">
        {/* Sidebar */}
        <div
          className="w-1/3 h-full p-8 text-white"
          style={{ backgroundColor: theme.primaryColor }}
        >
          <div className="mb-8">
            <h1 className="text-3xl font-bold uppercase tracking-wider mb-1">
              {personalInfo.firstName}
            </h1>
            <h1 className="text-3xl font-light uppercase tracking-wider">
              {personalInfo.lastName}
            </h1>
            <p className="mt-4 text-blue-100 font-medium">
              {personalInfo.jobTitle}
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <h2 className="text-lg font-semibold border-b border-blue-400 pb-1 mb-4 uppercase">Contact</h2>
            <div className="flex items-center gap-3">
              <Mail size={16} />
              <span className="break-all">{personalInfo.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={16} />
              <span>{personalInfo.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={16} />
              <span>{personalInfo.city}, {personalInfo.zipCode}</span>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-lg font-semibold border-b border-blue-400 pb-1 mb-4 uppercase">Compétences</h2>
            <div className="space-y-3">
              {skills.map(skill => (
                <div key={skill.id}>
                  <p className="text-sm mb-1">{skill.name}</p>
                  <div className="w-full bg-blue-900/30 h-1.5 rounded-full">
                    <div
                      className="bg-white h-full rounded-full"
                      style={{ width: `${(skill.level / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-2/3 p-8 bg-white">
          <section className="mb-8">
            <h2 className="text-xl font-bold uppercase tracking-wide mb-4 flex items-center gap-2" style={{ color: theme.primaryColor }}>
              Profil
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm">
              {personalInfo.summary}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold uppercase tracking-wide mb-4" style={{ color: theme.primaryColor }}>
              Expériences
            </h2>
            <div className="space-y-6">
              {experiences.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-gray-800">{exp.position}</h3>
                    <span className="text-xs font-medium text-gray-500">{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <p className="text-sm text-blue-600 mb-2 font-medium">{exp.company}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide mb-4" style={{ color: theme.primaryColor }}>
              Formation
            </h2>
            <div className="space-y-4">
              {educations.map(edu => (
                <div key={edu.id}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-gray-800">{edu.degree}</h3>
                    <span className="text-xs font-medium text-gray-500">{edu.startDate} - {edu.endDate}</span>
                  </div>
                  <p className="text-sm text-gray-600">{edu.school}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </TemplateWrapper>
  );
};
