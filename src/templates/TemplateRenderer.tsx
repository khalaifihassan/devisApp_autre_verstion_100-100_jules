import React from 'react';
import TemplateWrapper from './TemplateWrapper';
import Modern from './models/Modern';
import Professional from './models/Professional';
import Minimalist from './models/Minimalist';
import Creative from './models/Creative';
import Student from './models/Student';
import Tech from './models/Tech';
import Classic from './models/Classic';
import type { CVData } from '../types/cv';

interface TemplateRendererProps {
  data: CVData;
}

const TemplateRenderer: React.FC<TemplateRendererProps> = ({ data }) => {
  const renderTemplate = () => {
    switch (data.templateId) {
      case 'modern': return <Modern data={data} />;
      case 'professional': return <Professional data={data} />;
      case 'minimalist': return <Minimalist data={data} />;
      case 'creative': return <Creative data={data} />;
      case 'student': return <Student data={data} />;
      case 'tech': return <Tech data={data} />;
      case 'classic': return <Classic data={data} />;
      default: return <Modern data={data} />;
    }
  };

  return (
    <TemplateWrapper data={data}>
      {renderTemplate()}
    </TemplateWrapper>
  );
};

export default TemplateRenderer;
