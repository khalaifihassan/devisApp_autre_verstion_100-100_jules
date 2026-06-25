import { useCVStore } from '../store/useCVStore';
import { TemplateWrapper } from './TemplateWrapper';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const Moderne = () => {
  const { cv } = useCVStore();
  const { t } = useTranslation();
  const { personalInfo, experiences, educations, skills, theme } = cv;

  return (
    <TemplateWrapper>
      <div className="flex flex-col h-full">
        {/* Header */}
        <header className="p-10 text-white" style={{ backgroundColor: theme.primaryColor }}>
          <h1 className="text-4xl font-bold uppercase tracking-wide">
            {(personalInfo.firstName || '')} {(personalInfo.lastName || '')}
          </h1>
          <p className="text-xl mt-2 opacity-90 font-medium">
            {personalInfo.jobTitle || ''}
          </p>

          <div className="flex flex-wrap gap-6 mt-6 text-sm">
            {personalInfo.email && (
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" /> {personalInfo.email}
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" /> {personalInfo.phone}
              </div>
            )}
            {personalInfo.address && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" /> {personalInfo.address}
              </div>
            )}
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Main Content */}
          <main className="flex-[2] p-10 space-y-8">
            {personalInfo.summary && (
              <section>
                <h2 className="section-title">{t('summary')}</h2>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{personalInfo.summary}</p>
              </section>
            )}

            <section>
              <h2 className="section-title">{t('experience')}</h2>
              <div className="space-y-6">
                {experiences.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-base">{exp.position}</h3>
                      <span className="text-xs font-medium text-gray-500">
                        {exp.startDate} - {exp.current ? 'Présent' : exp.endDate}
                      </span>
                    </div>
                    <p className="text-sm font-semibold opacity-80">{exp.company}</p>
                    <p className="text-xs mt-2 leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="section-title">{t('education')}</h2>
              <div className="space-y-4">
                {educations.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-sm">{edu.degree}</h3>
                      <span className="text-xs text-gray-500">{edu.startDate} - {edu.endDate}</span>
                    </div>
                    <p className="text-xs font-medium">{edu.school}</p>
                  </div>
                ))}
              </div>
            </section>
          </main>

          {/* Sidebar */}
          <aside className="flex-1 bg-gray-50 p-10 border-l border-gray-100">
            <section>
              <h2 className="section-title">{t('skills')}</h2>
              <div className="space-y-3">
                {skills.map((skill) => (
                  <div key={skill.id}>
                    <p className="text-xs font-medium mb-1">{skill.name}</p>
                    <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all duration-500"
                        style={{
                          width: `${(skill.level / 5) * 100}%`,
                          backgroundColor: theme.primaryColor
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </TemplateWrapper>
  );
};
