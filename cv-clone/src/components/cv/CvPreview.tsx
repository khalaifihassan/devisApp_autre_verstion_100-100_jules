// src/components/cv/CvPreview.tsx
import React from 'react';
import { useCvStore, TemplateID } from '../../store/cvStore';
import { ModernTemplate } from './templates/ModernTemplate';
// Import other templates here as they are created
// import { ProfessionalTemplate } from './templates/ProfessionalTemplate';

// A map to associate template IDs with their components
const templateMap: { [key in TemplateID]?: React.FC<{ cv: any }> } = {
  modern: ModernTemplate,
  // professional: ProfessionalTemplate,
};

export const CvPreview = () => {
  const { cv } = useCvStore();

  // Select the component based on the current template ID
  const SelectedTemplate = templateMap[cv.template];

  if (!SelectedTemplate) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-lg text-red-500">
        Error: Template "{cv.template}" not found.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* The selected template component is rendered here */}
      <SelectedTemplate cv={cv} />
    </div>
  );
};
