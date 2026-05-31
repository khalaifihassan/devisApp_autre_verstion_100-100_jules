import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCVStore } from '../store/useCVStore';
import { cvService } from '../services/cvService';
import { auth } from '../services/firebase';
import { exportToPDF } from '../services/pdfService';
import TemplateRenderer from '../templates/TemplateRenderer';
import { PersonalInfoForm } from '../components/editor/PersonalInfoForm';
import { ExperienceForm } from '../components/editor/ExperienceForm';
import { EducationForm } from '../components/editor/EducationForm';
import { SkillsForm } from '../components/editor/SkillsForm';
import { Button } from '../components/ui/Button';
import {
  ChevronLeft,
  Download,
  Save,
  Layout,
  Palette,
  User,
  Briefcase,
  GraduationCap,
  Wrench
} from 'lucide-react';

const EditorPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const cv = useCVStore((state) => state.cv);
  const setCV = useCVStore((state) => state.setCV);
  const updateTheme = useCVStore((state) => state.updateTheme);

  const [activeTab, setActiveTab] = useState<'info' | 'exp' | 'edu' | 'skills'>('info');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (id && id !== 'new' && id !== 'guest') {
      const loadCV = async () => {
        const data = await cvService.getCV(id);
        if (data) setCV(data);
      };
      loadCV();
    }
  }, [id, setCV]);

  const handleSave = async () => {
    const user = auth.currentUser;
    if (!user) {
      alert("Veuillez vous connecter pour sauvegarder votre CV.");
      navigate('/login');
      return;
    }

    setSaving(true);
    try {
      const savedId = await cvService.saveCV(cv, user.uid);
      if (id === 'new') {
        navigate(`/editor/${savedId}`, { replace: true });
      }
      alert("CV enregistré avec succès !");
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'enregistrement.");
    } finally {
      setSaving(false);
    }
  };

  const templates = useMemo(() => [
    { id: 'moderne', name: 'Moderne' },
    { id: 'professionnel', name: 'Professionnel' },
    { id: 'minimaliste', name: 'Minimaliste' },
    { id: 'creatif', name: 'Créatif' },
    { id: 'etudiant', name: 'Étudiant' },
    { id: 'tech', name: 'Tech' },
    { id: 'classique', name: 'Classique' },
  ], []);

  return (
    <div className="h-screen flex flex-col bg-gray-100 overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b px-6 py-3 flex justify-between items-center z-10 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-gray-100 rounded-full">
            <ChevronLeft size={20} />
          </button>
          <input
            className="text-lg font-bold bg-transparent border-none focus:ring-0 w-48"
            value={cv.title}
            onChange={(e) => useCVStore.setState(state => ({ cv: { ...state.cv, title: e.target.value } }))}
          />
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" className="gap-2" onClick={() => exportToPDF('cv-preview', cv.title)}>
            <Download size={18} /> PDF
          </Button>
          <Button className="gap-2" onClick={handleSave} disabled={saving}>
            <Save size={18} /> {saving ? 'Enregistrement...' : 'Enregistrer'}
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Controls */}
        <aside className="w-96 bg-white border-r flex flex-col overflow-hidden">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('info')}
              className={`flex-1 p-3 flex flex-col items-center gap-1 border-b-2 transition-colors ${activeTab === 'info' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:bg-gray-50'}`}
            >
              <User size={20} /> <span className="text-[10px] font-bold uppercase">Infos</span>
            </button>
            <button
              onClick={() => setActiveTab('exp')}
              className={`flex-1 p-3 flex flex-col items-center gap-1 border-b-2 transition-colors ${activeTab === 'exp' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:bg-gray-50'}`}
            >
              <Briefcase size={20} /> <span className="text-[10px] font-bold uppercase">Exp</span>
            </button>
            <button
              onClick={() => setActiveTab('edu')}
              className={`flex-1 p-3 flex flex-col items-center gap-1 border-b-2 transition-colors ${activeTab === 'edu' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:bg-gray-50'}`}
            >
              <GraduationCap size={20} /> <span className="text-[10px] font-bold uppercase">Edu</span>
            </button>
            <button
              onClick={() => setActiveTab('skills')}
              className={`flex-1 p-3 flex flex-col items-center gap-1 border-b-2 transition-colors ${activeTab === 'skills' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:bg-gray-50'}`}
            >
              <Wrench size={20} /> <span className="text-[10px] font-bold uppercase">Skills</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
             {activeTab === 'info' && <PersonalInfoForm />}
             {activeTab === 'exp' && <ExperienceForm />}
             {activeTab === 'edu' && <EducationForm />}
             {activeTab === 'skills' && <SkillsForm />}

             <div className="mt-10 pt-10 border-t space-y-8">
               <section>
                 <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                   <Layout size={16} /> Modèle de CV
                 </h3>
                 <div className="grid grid-cols-2 gap-2">
                   {templates.map(t => (
                     <button
                       key={t.id}
                       onClick={() => updateTheme({ templateId: t.id })}
                       className={`p-2 text-xs border rounded-md transition-all ${cv.theme.templateId === t.id ? 'bg-blue-50 border-blue-600 text-blue-600 font-bold' : 'hover:bg-gray-50 text-gray-600'}`}
                     >
                       {t.name}
                     </button>
                   ))}
                 </div>
               </section>

               <section>
                 <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                   <Palette size={16} /> Personnalisation
                 </h3>
                 <div className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-500 block mb-2">Couleur principale</label>
                      <div className="flex gap-2">
                        {['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#6366f1', '#1e1e1e'].map(color => (
                          <button
                            key={color}
                            onClick={() => updateTheme({ primaryColor: color })}
                            className={`w-8 h-8 rounded-full border-2 ${cv.theme.primaryColor === color ? 'border-blue-600 scale-110' : 'border-transparent'}`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 block mb-2">Police de caractères</label>
                      <div className="flex gap-2">
                        {(['sans', 'serif', 'mono'] as const).map(font => (
                          <button
                            key={font}
                            onClick={() => updateTheme({ fontFamily: font })}
                            className={`flex-1 p-2 text-xs border rounded-md capitalize ${cv.theme.fontFamily === font ? 'bg-blue-50 border-blue-600 text-blue-600 font-bold' : 'text-gray-600'}`}
                          >
                            {font}
                          </button>
                        ))}
                      </div>
                    </div>
                 </div>
               </section>
             </div>
          </div>
        </aside>

        {/* Preview Area */}
        <main className="flex-1 bg-gray-200 p-8 overflow-y-auto flex justify-center">
          <div className="origin-top transition-transform duration-300" style={{ transform: 'scale(0.85)' }}>
             <TemplateRenderer data={cv} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default EditorPage;
