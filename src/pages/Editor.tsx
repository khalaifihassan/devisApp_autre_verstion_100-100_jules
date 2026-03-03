import React from 'react';
import { useCVStore } from '../store/useCVStore';
import { PersonalInfoForm } from '../components/editor/PersonalInfoForm';
import { ExperienceForm } from '../components/editor/ExperienceForm';
import { TemplateSelector } from '../components/editor/TemplateSelector';
import { getTemplate } from '../templates';
import { Download, Save } from 'lucide-react';
import { exportToPDF } from '../services/pdfService';

const Editor: React.FC = () => {
  const { cvData } = useCVStore();

  const renderTemplate = () => {
    const TemplateComponent = getTemplate(cvData.templateId);
    return <TemplateComponent data={cvData} />;
  };

  const handleDownload = async () => {
    await exportToPDF('cv-template', `CV_${cvData.personalInfo.fullName.replace(/\s+/g, '_')}.pdf`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Bar */}
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center sticky top-0 z-10 shadow-sm">
        <h1 className="text-xl font-bold text-gray-800">CV Builder</h1>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition">
            <Save size={18} /> Sauvegarder
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            <Download size={18} /> Exporter PDF
          </button>
        </div>
      </header>

      <main className="flex-grow flex flex-col lg:flex-row overflow-hidden">
        {/* Editor Side */}
        <div className="w-full lg:w-1/2 overflow-y-auto p-6 space-y-6">
          <TemplateSelector />
          <PersonalInfoForm />
          <ExperienceForm />
          {/* Les autres formulaires suivront... */}
        </div>

        {/* Preview Side */}
        <div className="w-full lg:w-1/2 bg-gray-200 p-8 overflow-y-auto flex justify-center items-start">
          <div className="transform scale-[0.6] sm:scale-[0.8] origin-top shadow-2xl bg-white">
            {renderTemplate()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Editor;
