import React from 'react';
import { useCVStore } from '../store/cvStore';
import PersonalInfoForm from '../components/editor/PersonalInfoForm';
import ExperienceForm from '../components/editor/ExperienceForm';
import EducationForm from '../components/editor/EducationForm';
import SkillsForm from '../components/editor/SkillsForm';
import TemplateRenderer from '../templates/TemplateRenderer';
import { Download, Save, Layout, Settings, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { pdfService } from '../services/pdfService';
import { cvService } from '../services/cvService';
import { auth } from '../services/firebase';

const EditorPage: React.FC = () => {
  const { t } = useTranslation();
  const { cvData, setCVData } = useCVStore();
  const [saveStatus, setSaveStatus] = React.useState<'idle' | 'saving' | 'saved'>('idle');

  const handleSave = async () => {
    const user = auth.currentUser;
    if (!user) {
      alert("Veuillez vous connecter pour sauvegarder votre CV.");
      return;
    }

    setSaveStatus('saving');
    try {
      await cvService.saveCV(user.uid, cvData);
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } catch (err) {
      console.error(err);
      setSaveStatus('idle');
      alert("Erreur lors de la sauvegarde.");
    }
  };

  const templates = [
    { id: 'modern', name: t('modern') },
    { id: 'professional', name: t('professional') },
    { id: 'minimalist', name: t('minimalist') },
    { id: 'creative', name: t('creative') },
    { id: 'student', name: t('student') },
    { id: 'tech', name: t('tech') },
    { id: 'classic', name: t('classic') },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <h1 className="font-black text-xl tracking-tighter text-blue-600">CV.builder</h1>
          <input
            className="text-sm font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-md border-none focus:ring-2 focus:ring-blue-500 w-64"
            value={cvData.title}
            onChange={(e) => setCVData({ title: e.target.value })}
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            disabled={saveStatus === 'saving'}
            className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
          >
            {saveStatus === 'saved' ? <CheckCircle size={18} className="text-green-500" /> : <Save size={18} />}
            {saveStatus === 'saving' ? '...' : t('save')}
          </button>
          <button
            onClick={() => pdfService.generatePDF('cv-preview', `${cvData.title}.pdf`)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
          >
            <Download size={18} />
            {t('downloadPDF')}
          </button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Editor Sidebar */}
        <div className="w-[500px] border-r border-slate-200 bg-white overflow-y-auto p-8 space-y-10 custom-scrollbar">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-slate-400">
              <Layout size={18} />
              <span className="text-xs font-black uppercase tracking-widest">{t('templates')}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {templates.map(tmp => (
                <button
                  key={tmp.id}
                  onClick={() => setCVData({ templateId: tmp.id })}
                  className={`px-4 py-2 text-xs font-bold rounded-lg border-2 transition-all ${
                    cvData.templateId === tmp.id
                      ? 'border-blue-600 bg-blue-50 text-blue-600'
                      : 'border-slate-100 text-slate-500 hover:border-slate-200'
                  }`}
                >
                  {tmp.name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-slate-400">
              <Settings size={18} />
              <span className="text-xs font-black uppercase tracking-widest">{t('settings')}</span>
            </div>
            <div className="flex items-center gap-4">
               <input
                type="color"
                value={cvData.theme.primaryColor}
                onChange={(e) => setCVData({ theme: { ...cvData.theme, primaryColor: e.target.value } })}
                className="h-10 w-20 rounded cursor-pointer"
               />
               <select
                value={cvData.theme.fontFamily}
                onChange={(e) => setCVData({ theme: { ...cvData.theme, fontFamily: e.target.value } })}
                className="flex-1 h-10 px-3 bg-slate-50 border border-slate-100 rounded-lg text-sm font-medium"
               >
                 <option value="sans">Sans Serif (Inter)</option>
                 <option value="serif">Serif (Merriweather)</option>
                 <option value="mono">Monospace (Fira Code)</option>
               </select>
            </div>
          </div>

          <PersonalInfoForm />
          <ExperienceForm />
          <EducationForm />
          <SkillsForm />
        </div>

        {/* Preview Area */}
        <div className="flex-1 bg-slate-100 overflow-y-auto p-12 flex justify-center custom-scrollbar">
          <div className="origin-top scale-[0.85] xl:scale-100 transition-transform">
            <TemplateRenderer data={cvData} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default EditorPage;
