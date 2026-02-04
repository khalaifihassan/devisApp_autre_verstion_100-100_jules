import React from 'react';
import { useResumeStore } from '../store/useResumeStore';
import { PersonalInfoForm } from '../components/forms/PersonalInfoForm';
import { ExperienceForm } from '../components/forms/ExperienceForm';
import { EducationForm } from '../components/forms/EducationForm';
import { SkillsForm } from '../components/forms/SkillsForm';
import { LanguagesForm } from '../components/forms/LanguagesForm';
import { ResumeRenderer } from '../templates/ResumeRenderer';
import { Download, Save, Layout as LayoutIcon, Type, Palette } from 'lucide-react';
import { exportToPDF } from '../utils/pdfExport';
import { resumeService } from '../services/resumeService';

export const Editor: React.FC = () => {
  const { currentResume, setCurrentResume } = useResumeStore();

  const handleSave = async () => {
    if (currentResume) {
      try {
        await resumeService.saveResume(currentResume);
        alert('CV sauvegardé avec succès !');
      } catch (err) {
        console.error(err);
        alert('Erreur lors de la sauvegarde.');
      }
    }
  };

  const handleExport = async () => {
    if (currentResume) {
      await exportToPDF('resume-preview', currentResume.title || 'mon-cv');
    }
  };

  if (!currentResume) return <div>Chargement...</div>;

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Topbar */}
      <header className="h-16 bg-white border-b px-6 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-primary-600">CV Builder</h1>
          <div className="h-6 w-px bg-gray-200" />
          <input
            type="text"
            value={currentResume.title}
            onChange={(e) => setCurrentResume({...currentResume, title: e.target.value})}
            className="font-medium text-gray-700 bg-transparent border-none focus:ring-0 p-0"
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-md transition-colors border"
          >
            <Save size={18} /> Sauvegarder
          </button>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-md transition-colors shadow-sm"
          >
            <Download size={18} /> Export PDF
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Controls */}
        <aside className="w-64 bg-white border-r overflow-y-auto p-4 space-y-8 hidden md:block">
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <LayoutIcon size={14} /> Modèle
            </h4>
            <select
              value={currentResume.templateId}
              onChange={(e) => setCurrentResume({...currentResume, templateId: e.target.value})}
              className="w-full border rounded-md p-2 text-sm"
            >
              <option value="modern">Moderne</option>
              <option value="professional">Professionnel</option>
              <option value="minimalist">Minimaliste</option>
              <option value="creative">Créatif</option>
              <option value="student">Étudiant</option>
              <option value="tech">Tech</option>
              <option value="classic">Classique</option>
            </select>
          </div>

          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Palette size={14} /> Couleur
            </h4>
            <div className="flex flex-wrap gap-2">
              {['#0ea5e9', '#ef4444', '#10b981', '#f59e0b', '#6366f1', '#111827'].map(color => (
                <button
                  key={color}
                  onClick={() => setCurrentResume({...currentResume, color})}
                  className={`w-8 h-8 rounded-full border-2 ${currentResume.color === color ? 'border-primary-500 scale-110' : 'border-transparent'}`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Type size={14} /> Police
            </h4>
            <select
              value={currentResume.font}
              onChange={(e) => setCurrentResume({...currentResume, font: e.target.value})}
              className="w-full border rounded-md p-2 text-sm"
            >
              <option value="Inter">Inter</option>
              <option value="Roboto">Roboto</option>
              <option value="Open Sans">Open Sans</option>
              <option value="serif">Serif (Classic)</option>
              <option value="mono">Monospace</option>
            </select>
          </div>
        </aside>

        {/* Form Area */}
        <main className="flex-1 overflow-y-auto p-8 max-w-2xl mx-auto">
          <div className="space-y-8">
            <PersonalInfoForm />
            <ExperienceForm />
            <EducationForm />
            <SkillsForm />
            <LanguagesForm />
          </div>
        </main>

        {/* Preview Area */}
        <section className="flex-1 bg-gray-200 overflow-y-auto p-8 hidden lg:flex justify-center items-start">
          <div className="scale-[0.6] sm:scale-[0.7] md:scale-[0.8] lg:scale-[0.85] xl:scale-100 origin-top">
            <ResumeRenderer resume={currentResume} />
          </div>
        </section>
      </div>
    </div>
  );
};
