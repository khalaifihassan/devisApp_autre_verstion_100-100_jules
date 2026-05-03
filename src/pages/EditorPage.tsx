import React from 'react';
import PersonalInfoForm from '../components/editor/PersonalInfoForm';
import ExperienceForm from '../components/editor/ExperienceForm';
import EducationForm from '../components/editor/EducationForm';
import SkillsForm from '../components/editor/SkillsForm';
import ThemeSelector from '../components/editor/ThemeSelector';
import CVPreview from '../components/preview/CVPreview';
import { useCVStore } from '../store/useCVStore';
import { Button } from '../components/common/UI';
import { Download, Layout, Save, ArrowLeft } from 'lucide-react';
import { exportToPDF } from '../services/pdfService';
import { Link } from 'react-router-dom';

const EditorPage: React.FC = () => {
  const { cvData, setCVData } = useCVStore();

  const templates = [
    { id: 'modern', name: 'Moderne' },
    { id: 'professional', name: 'Professionnel' },
    { id: 'minimalist', name: 'Minimaliste' },
    { id: 'creative', name: 'Créatif' },
    { id: 'student', name: 'Étudiant' },
    { id: 'tech', name: 'Tech' },
    { id: 'classic', name: 'Classique' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Toolbar */}
      <nav className="bg-white border-b px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-gray-500 hover:text-gray-700">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-lg font-bold text-gray-800">Éditeur de CV</h1>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" size="sm" className="flex gap-2">
            <Save size={18} /> Sauvegarder
          </Button>
          <Button
            size="sm"
            className="flex gap-2"
            onClick={() => exportToPDF('cv-preview-container', `CV_${cvData.personalInfo.lastName}.pdf`)}
          >
            <Download size={18} /> Télécharger PDF
          </Button>
        </div>
      </nav>

      <div className="flex-1 container mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Forms Side */}
        <div className="flex flex-col gap-8 pb-20">
          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 border-b pb-4 mb-6 flex items-center gap-2">
              <Layout size={20} /> Choisir un modèle
            </h2>
            <div className="flex flex-wrap gap-3">
              {templates.map(t => (
                <button
                  key={t.id}
                  onClick={() => setCVData({ templateId: t.id })}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    cvData.templateId === t.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </section>

          <ThemeSelector />
          <PersonalInfoForm />
          <ExperienceForm />
          <EducationForm />
          <SkillsForm />
        </div>

        {/* Preview Side */}
        <div className="hidden lg:block">
          <CVPreview />
        </div>
      </div>
    </div>
  );
};

export default EditorPage;
