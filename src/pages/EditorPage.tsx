import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCVStore } from '../store/useCVStore';
import { cvService } from '../services/cvService';
import { authService } from '../services/authService';
import { pdfService } from '../services/pdfService';
import { Button } from '../components/ui/Button';
import {
  User,
  Briefcase,
  GraduationCap,
  Settings,
  Eye,
  Save,
  Download,
  ChevronLeft
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { PersonalInfoForm } from '../components/forms/PersonalInfoForm';
import { ExperienceForm } from '../components/forms/ExperienceForm';
import { EducationForm } from '../components/forms/EducationForm';
import { SkillsForm } from '../components/forms/SkillsForm';
import { ThemeSelector } from '../components/forms/ThemeSelector';
import { TemplateRenderer } from '../templates/TemplateRenderer';

export const EditorPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { cv, setCV, resetCV } = useCVStore();
  const [activeTab, setActiveTab] = useState('personal');
  const [isSaving, setIsSaving] = useState(false);
  const user = authService.getCurrentUser();

  useEffect(() => {
    const loadCV = async () => {
      if (id === 'new') {
        resetCV();
        if (user) useCVStore.setState(state => ({ cv: { ...state.cv, userId: user.uid } }));
      } else if (id) {
        const data = await cvService.getCVById(id);
        if (data) setCV(data);
      }
    };
    loadCV();
  }, [id, setCV, resetCV, user]);

  const handleSave = async () => {
    if (!user) {
      alert("Veuillez vous connecter pour sauvegarder votre CV.");
      return;
    }
    try {
      setIsSaving(true);
      const savedId = await cvService.saveCV({ ...cv, userId: user.uid });
      if (id === 'new') navigate(`/editor/${savedId}`, { replace: true });
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDownload = async () => {
    try {
      await pdfService.generatePDF('cv-preview', `${cv.title || 'cv'}.pdf`);
    } catch (err) {
      alert("Erreur lors de la génération du PDF");
    }
  };

  const tabs = [
    { id: 'personal', label: t('personalInfo'), icon: User },
    { id: 'experience', label: t('experience'), icon: Briefcase },
    { id: 'education', label: t('education'), icon: GraduationCap },
    { id: 'skills', label: t('skills'), icon: Settings },
    { id: 'theme', label: 'Modèle', icon: Eye },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-white border-b border-gray-200 px-6 py-3 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
            <ChevronLeft className="w-4 h-4 mr-1" />
            Retour
          </Button>
          <input
            type="text"
            className="font-semibold text-lg bg-transparent border-none focus:ring-0 focus:outline-none"
            value={cv.title}
            onChange={(e) => useCVStore.setState(state => ({ cv: { ...state.cv, title: e.target.value } }))}
          />
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={handleSave} isLoading={isSaving}>
            <Save className="w-4 h-4 mr-2" />
            {t('save')}
          </Button>
          <Button size="sm" onClick={handleDownload}>
            <Download className="w-4 h-4 mr-2" />
            {t('download')}
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Navigation */}
        <aside className="w-20 lg:w-64 bg-white border-r border-gray-200 flex flex-col">
          <nav className="flex-1 py-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-primary-600 bg-primary-50 border-r-4 border-primary-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-5 h-5 shrink-0" />
                <span className="hidden lg:inline">{tab.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Form Area */}
        <main className="flex-1 overflow-y-auto bg-white p-8">
          <div className="max-w-3xl mx-auto">
            {activeTab === 'personal' && <PersonalInfoForm />}
            {activeTab === 'experience' && <ExperienceForm />}
            {activeTab === 'education' && <EducationForm />}
            {activeTab === 'skills' && <SkillsForm />}
            {activeTab === 'theme' && <ThemeSelector />}
          </div>
        </main>

        {/* Preview Area */}
        <aside className="hidden xl:flex flex-1 bg-gray-200 overflow-y-auto p-12 justify-center">
          <div className="sticky top-0 scale-75 2xl:scale-90 origin-top transform transition-transform">
            <TemplateRenderer />
          </div>
        </aside>
      </div>
    </div>
  );
};
