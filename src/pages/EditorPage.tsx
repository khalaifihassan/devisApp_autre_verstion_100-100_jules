import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, useNavigate } from 'react-router-dom';
import { Download, Save, ArrowLeft, Eye, Layout } from 'lucide-react';
import { useCVStore } from '../store/useCVStore';
import PersonalInfoForm from '../components/editor/PersonalInfoForm';
import ExperienceForm from '../components/editor/ExperienceForm';
import EducationForm from '../components/editor/EducationForm';
import SkillsForm from '../components/editor/SkillsForm';
import ThemeSelector from '../components/editor/ThemeSelector';
import { exportToPDF } from '../services/pdfService';
import { saveCV, getCVById } from '../services/cvService';
import { auth } from '../services/firebase';
import LanguageSwitcher from '../components/LanguageSwitcher';

// Templates
import Moderne from '../templates/Moderne';
import Professionnel from '../templates/Professionnel';
import Minimaliste from '../templates/Minimaliste';
import Creatif from '../templates/Creatif';
import Etudiant from '../templates/Etudiant';
import Tech from '../templates/Tech';
import Classique from '../templates/Classique';

const EditorPage: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const cv = useCVStore((state) => state.cv);
  const setCV = useCVStore((state) => state.setCV);
  const [showPreview, setShowPreview] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchCV = async () => {
      if (id && id !== 'new') {
        const data = await getCVById(id);
        if (data) setCV(data);
      }
    };
    fetchCV();
  }, [id, setCV]);

  const handleSave = async () => {
    if (!auth.currentUser) {
      alert(t('please_login_to_save'));
      return;
    }
    setIsSaving(true);
    try {
      await saveCV(auth.currentUser.uid, cv);
      alert(t('cv_saved_success'));
    } catch (error) {
      console.error(error);
      alert(t('cv_save_error'));
    } finally {
      setIsSaving(false);
    }
  };

  const handleExport = async () => {
    const filename = `${cv.personalInfo.firstName || 'CV'}_${cv.personalInfo.lastName || ''}.pdf`;
    await exportToPDF('cv-template', filename);
  };

  const renderTemplate = () => {
    switch (cv.theme.templateId) {
      case 'moderne': return <Moderne cv={cv} />;
      case 'professionnel': return <Professionnel cv={cv} />;
      case 'minimaliste': return <Minimaliste cv={cv} />;
      case 'creatif': return <Creatif cv={cv} />;
      case 'etudiant': return <Etudiant cv={cv} />;
      case 'tech': return <Tech cv={cv} />;
      case 'classique': return <Classique cv={cv} />;
      default: return <Moderne cv={cv} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="font-bold text-gray-800 truncate max-w-[200px]">
            {cv.title || t('untitled_cv')}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <button
            onClick={() => setShowPreview(!showPreview)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium text-sm transition-all ${
              showPreview
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {showPreview ? <Layout size={18} /> : <Eye size={18} />}
            {showPreview ? t('edit_mode') : t('preview_mode')}
          </button>

          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-md font-medium text-sm hover:bg-gray-50 transition-all"
          >
            <Save size={18} className={isSaving ? 'animate-spin' : ''} />
            {t('save')}
          </button>

          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md font-medium text-sm hover:bg-blue-700 transition-all shadow-md"
          >
            <Download size={18} />
            {t('export_pdf')}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Editor Side */}
        <div className={`flex-1 overflow-y-auto p-8 transition-all ${showPreview ? 'hidden lg:block lg:w-1/2' : 'w-full'}`}>
          <div className="max-w-3xl mx-auto space-y-8">
            <ThemeSelector />
            <PersonalInfoForm />
            <ExperienceForm />
            <EducationForm />
            <SkillsForm />
          </div>
        </div>

        {/* Preview Side */}
        <div className={`flex-1 bg-gray-200 overflow-y-auto p-8 flex justify-center ${showPreview ? 'block w-full' : 'hidden lg:flex lg:w-1/2 border-l border-gray-300'}`}>
          <div className="transform scale-[0.6] sm:scale-[0.8] md:scale-[0.9] lg:scale-100 origin-top shadow-2xl mb-12">
            {renderTemplate()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default EditorPage;
