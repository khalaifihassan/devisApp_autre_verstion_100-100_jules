import React from 'react';
import { useCVStore } from '../store/useCVStore';
import { CVForm } from '../components/editor/CVForm';
import { CVPreview } from '../components/editor/CVPreview';
import { Button } from '../components/ui/Button';
import { Download, Save, Layout, ChevronLeft } from 'lucide-react';
import { pdfService } from '../services/pdfService';
import { cvService } from '../services/cvService';
import { auth } from '../services/firebase';
import { useNavigate } from 'react-router-dom';
import { LanguageSwitcher } from '../components/ui/LanguageSwitcher';

const templates = [
  { id: 'modern', name: 'Moderne' },
  { id: 'professional', name: 'Professionnel' },
  { id: 'minimal', name: 'Minimaliste' },
  { id: 'creative', name: 'Créatif' },
  { id: 'student', name: 'Étudiant' },
  { id: 'tech', name: 'Tech' },
  { id: 'classic', name: 'Classique' },
];

const Editor: React.FC = () => {
  const { cvData, setCVData } = useCVStore();
  const navigate = useNavigate();

  const handleDownload = () => {
    pdfService.downloadPDF('cv-template-container', `CV_${cvData.personalInfo.lastName}.pdf`);
  };

  const handleSave = async () => {
    const user = auth.currentUser;
    if (user) {
      await cvService.saveCV(user.uid, cvData);
      alert('CV sauvegardé !');
    } else {
      alert('Connectez-vous pour sauvegarder dans le cloud.');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="h-16 bg-white border-b flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={() => navigate('/dashboard')}>
            <ChevronLeft size={16} />
          </Button>
          <h1 className="font-bold text-lg hidden sm:block">CV Builder</h1>
          <input
            className="border-none font-medium text-gray-600 focus:ring-0 p-1"
            value={cvData.title}
            onChange={(e) => setCVData({ title: e.target.value })}
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          <div className="flex items-center gap-1 border-r pr-4 mr-2 hidden lg:flex">
             <Layout size={16} className="text-gray-400" />
             <select
              value={cvData.templateId}
              onChange={(e) => setCVData({ templateId: e.target.value })}
              className="text-sm border-none bg-transparent font-medium focus:ring-0"
             >
               {templates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
             </select>
          </div>
          <Button variant="outline" size="sm" onClick={handleSave} className="hidden sm:flex">
            <Save size={16} className="mr-2" /> Sauvegarder
          </Button>
          <Button size="sm" onClick={handleDownload}>
            <Download size={16} className="mr-2" /> PDF
          </Button>
          <LanguageSwitcher />
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden">
        {/* Left Form */}
        <div className="flex-1 overflow-y-auto bg-gray-50 flex justify-center py-10">
          <CVForm />
        </div>

        {/* Right Preview */}
        <div className="hidden lg:flex flex-1 border-l">
          <CVPreview />
        </div>
      </main>
    </div>
  );
};

export default Editor;
