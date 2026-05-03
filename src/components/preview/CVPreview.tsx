import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import Modern from '../../templates/models/Modern';
import Professional from '../../templates/models/Professional';
import Minimalist from '../../templates/models/Minimalist';
import Creative from '../../templates/models/Creative';
import Student from '../../templates/models/Student';
import Tech from '../../templates/models/Tech';
import Classic from '../../templates/models/Classic';

const CVPreview: React.FC = () => {
  const { cvData } = useCVStore();

  const renderTemplate = () => {
    switch (cvData.templateId) {
      case 'modern':
        return <Modern data={cvData} />;
      case 'professional':
        return <Professional data={cvData} />;
      case 'minimalist':
        return <Minimalist data={cvData} />;
      case 'creative':
        return <Creative data={cvData} />;
      case 'student':
        return <Student data={cvData} />;
      case 'tech':
        return <Tech data={cvData} />;
      case 'classic':
        return <Classic data={cvData} />;
      default:
        return <Modern data={cvData} />;
    }
  };

  return (
    <div className="sticky top-8 bg-gray-200 p-8 rounded-xl shadow-inner overflow-auto max-h-[calc(100vh-4rem)] flex justify-center">
      <div className="origin-top scale-[0.6] xl:scale-[0.8] transition-transform">
        {renderTemplate()}
      </div>
    </div>
  );
};

export default CVPreview;
