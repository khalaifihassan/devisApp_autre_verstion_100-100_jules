import React from 'react';
import { useCVStore } from '../store/useCVStore';
import ModernTemplate from '../templates/ModernTemplate';
import ProfessionalTemplate from '../templates/ProfessionalTemplate';
import MinimalistTemplate from '../templates/MinimalistTemplate';
import CreativeTemplate from '../templates/CreativeTemplate';
import StudentTemplate from '../templates/StudentTemplate';
import TechTemplate from '../templates/TechTemplate';
import ClassicTemplate from '../templates/ClassicTemplate';
import type { TemplateProps } from '../templates/TemplateProps';

const templates: Record<string, React.FC<TemplateProps>> = {
  modern: ModernTemplate,
  professional: ProfessionalTemplate,
  minimalist: MinimalistTemplate,
  creative: CreativeTemplate,
  student: StudentTemplate,
  tech: TechTemplate,
  classic: ClassicTemplate,
};

const CVPreview: React.FC = () => {
  const { cvData } = useCVStore();
  const SelectedTemplate = templates[cvData.templateId] || ModernTemplate;

  return (
    <div className="sticky top-4 bg-white shadow-xl rounded-lg overflow-hidden min-h-[1123px] w-[794px] mx-auto origin-top scale-[0.6] lg:scale-[0.8] xl:scale-100 transition-transform">
      <div id="cv-preview-content" className="p-0 h-full w-full">
         <SelectedTemplate data={cvData} />
      </div>
    </div>
  );
};

export default CVPreview;
