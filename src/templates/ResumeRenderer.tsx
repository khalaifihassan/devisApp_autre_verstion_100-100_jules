import React from 'react';
import type { Resume } from '../types/resume';
import { ModernTemplate } from './ModernTemplate';
import { ProfessionalTemplate } from './ProfessionalTemplate';
import { MinimalistTemplate } from './MinimalistTemplate';
import { CreativeTemplate } from './CreativeTemplate';
import { StudentTemplate } from './StudentTemplate';
import { TechTemplate } from './TechTemplate';
import { ClassicTemplate } from './ClassicTemplate';

interface ResumeRendererProps {
  resume: Resume;
}

export const ResumeRenderer: React.FC<ResumeRendererProps> = ({ resume }) => {
  const { templateId, color, font, data } = resume;

  const templates: Record<string, React.FC<any>> = {
    modern: ModernTemplate,
    professional: ProfessionalTemplate,
    minimalist: MinimalistTemplate,
    creative: CreativeTemplate,
    student: StudentTemplate,
    tech: TechTemplate,
    classic: ClassicTemplate,
  };

  const SelectedTemplate = templates[templateId] || ModernTemplate;

  return (
    <div id="resume-preview" className="origin-top transition-transform duration-300">
      <SelectedTemplate data={data} color={color} font={font} />
    </div>
  );
};
