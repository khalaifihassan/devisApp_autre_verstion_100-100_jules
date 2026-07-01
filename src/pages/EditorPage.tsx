import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCVStore } from '../store/useCVStore';
import { PersonalInfoForm } from '../components/editor/PersonalInfoForm';
import { ExperienceForm } from '../components/editor/ExperienceForm';
import { EducationForm } from '../components/editor/EducationForm';
import { SkillsForm } from '../components/editor/SkillsForm';
import { LivePreview } from '../components/editor/LivePreview';
import { Button } from '../components/ui/Button';
import { cvService } from '../services/cvService';
import { authService } from '../services/authService';
import { Save, Download, ArrowLeft, ChevronLeft, ChevronRight, Layout, Palette } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useTranslation } from 'react-i18next';

export const EditorPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { cv, setCV, updateTheme } = useCVStore();
  const [activeTab, setActiveTab] = useState<'content' | 'design'>('content');
  const [isSaving, setIsSaving] = useState(false);
  const user = authService.getCurrentUser();

  useEffect(() => {
    if (id) {
      const loadCV = async () => {
        const data = await cvService.getCVById(id);
        if (data) setCV(data);
      };
      loadCV();
    }
  }, [id, setCV]);

  const handleSave = async () => {
    if (!user) {
      alert('Vous devez être connecté pour sauvegarder votre CV dans le cloud.');
      return;
    }
    setIsSaving(true);
    try {
      await cvService.saveCV({ ...cv, userId: user.uid });
      alert('CV sauvegardé !');
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la sauvegarde.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDownloadPDF = async () => {
    const element = document.getElementById('cv-template');
    if (!element) return;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${cv.personalInfo.lastName || 'cv'}_${cv.personalInfo.firstName || ''}.pdf`);
  };

  const templates = [
    { id: 'moderne', name: 'Moderne' },
    { id: 'professionnel', name: 'Professionnel' },
    { id: 'minimaliste', name: 'Minimaliste' },
    { id: 'creatif', name: 'Créatif' },
    { id: 'etudiant', name: 'Étudiant' },
    { id: 'tech', name: 'Tech' },
    { id: 'classique', name: 'Classique' },
  ];

  const colors = [
    '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#334155', '#2dd4bf'
  ];

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b px-6 py-3 flex justify-between items-center z-10 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(user ? '/dashboard' : '/login')} className="text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <input
            type="text"
            value={cv.title}
            onChange={(e) => useCVStore.getState().setCV({ ...cv, title: e.target.value })}
            className="text-lg font-bold bg-transparent border-none focus:ring-0 w-48"
          />
        </div>
        <div className="flex items-center gap-3">
          <select
            value={i18n.language}
            onChange={(e) => i18n.changeLanguage(e.target.value)}
            className="text-sm border-gray-300 rounded-md py-1"
          >
            <option value="fr">Français</option>
            <option value="en">English</option>
          </select>
          <Button variant="outline" size="sm" onClick={handleSave} isLoading={isSaving}>
            <Save size={16} className="mr-2" /> {t('save')}
          </Button>
          <Button size="sm" onClick={handleDownloadPDF}>
            <Download size={16} className="mr-2" /> PDF
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Editor */}
        <div className="w-full md:w-1/2 lg:w-[45%] bg-gray-50 overflow-y-auto border-r">
          <div className="flex border-b bg-white sticky top-0 z-10">
            <button
              className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 ${activeTab === 'content' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
              onClick={() => setActiveTab('content')}
            >
              <Layout size={18} /> Contenu
            </button>
            <button
              className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 ${activeTab === 'design' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
              onClick={() => setActiveTab('design')}
            >
              <Palette size={18} /> Design
            </button>
          </div>

          <div className="p-6">
            {activeTab === 'content' ? (
              <div className="space-y-6">
                <PersonalInfoForm />
                <ExperienceForm />
                <EducationForm />
                <SkillsForm />
              </div>
            ) : (
              <div className="space-y-8">
                <section>
                  <h3 className="text-lg font-bold mb-4">Modèles de CV</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {templates.map((tpl) => (
                      <button
                        key={tpl.id}
                        onClick={() => updateTheme({ templateId: tpl.id })}
                        className={`p-4 rounded-lg border-2 transition-all text-sm font-medium ${cv.theme.templateId === tpl.id ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 bg-white hover:border-gray-300'}`}
                      >
                        {tpl.name}
                      </button>
                    ))}
                  </div>
                </section>

                <section>
                  <h3 className="text-lg font-bold mb-4">Couleur principale</h3>
                  <div className="flex flex-wrap gap-3">
                    {colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => updateTheme({ primaryColor: color })}
                        className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${cv.theme.primaryColor === color ? 'border-gray-900 ring-2 ring-offset-2 ring-blue-500' : 'border-transparent'}`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </section>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: Preview */}
        <div className="hidden md:block md:w-1/2 lg:w-[55%] h-full">
          <LivePreview />
        </div>
      </div>
    </div>
  );
};
