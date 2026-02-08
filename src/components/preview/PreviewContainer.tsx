import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import { exportToPDF } from '../../services/pdfService';
import ModernTemplate from '../../templates/ModernTemplate';
import ProfessionalTemplate from '../../templates/ProfessionalTemplate';
import MinimalTemplate from '../../templates/MinimalTemplate';
import CreativeTemplate from '../../templates/CreativeTemplate';
import StudentTemplate from '../../templates/StudentTemplate';
import TechTemplate from '../../templates/TechTemplate';
import ClassicTemplate from '../../templates/ClassicTemplate';

const PreviewContainer: React.FC = () => {
  const { cvData } = useCVStore();

  const renderTemplate = () => {
    switch (cvData.templateId) {
      case 'modern':
        return <ModernTemplate data={cvData} />;
      case 'professional':
        return <ProfessionalTemplate data={cvData} />;
      case 'minimal':
        return <MinimalTemplate data={cvData} />;
      case 'creative':
        return <CreativeTemplate data={cvData} />;
      case 'student':
        return <StudentTemplate data={cvData} />;
      case 'tech':
        return <TechTemplate data={cvData} />;
      case 'classic':
        return <ClassicTemplate data={cvData} />;
      default:
        return <ModernTemplate data={cvData} />;
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-6 sticky top-0 z-20 bg-gray-200 w-full flex justify-center py-2 border-b border-gray-300">
        <button
          onClick={() => exportToPDF('cv-preview', `${cvData.title || 'cv'}.pdf`)}
          className="flex items-center gap-2 px-6 py-2 bg-white text-gray-800 rounded-full font-bold border border-gray-300 hover:bg-gray-50 transition-colors shadow-sm"
        >
          <span>📄</span> Télécharger en PDF
        </button>
      </div>
      <div className="shadow-2xl origin-top scale-[0.85] xl:scale-100">
        {renderTemplate()}
      </div>
    </div>
  );
};

export default PreviewContainer;
