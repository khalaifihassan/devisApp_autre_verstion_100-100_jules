import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PersonalInfoForm from '../components/editor/PersonalInfoForm';
import ExperienceForm from '../components/editor/ExperienceForm';
import EducationForm from '../components/editor/EducationForm';
import SkillsForm from '../components/editor/SkillsForm';
import TemplateSelector from '../components/editor/TemplateSelector';
import PreviewContainer from '../components/preview/PreviewContainer';
import { useCVStore } from '../store/useCVStore';
import { auth } from '../services/firebase';
import { saveCV, getCV } from '../services/cvService';

const EditorPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { cvData, setCVData } = useCVStore();

  useEffect(() => {
    const loadCV = async () => {
      const user = auth.currentUser;
      if (user && id) {
        const data = await getCV(user.uid, id);
        if (data) {
          setCVData(data);
        }
      }
    };
    loadCV();
  }, [id, setCVData]);

  const handleSave = async () => {
    const user = auth.currentUser;
    if (!user) {
      alert('Veuillez vous connecter pour sauvegarder votre CV.');
      navigate('/login');
      return;
    }

    try {
      const cvId = await saveCV(user.uid, cvData);
      if (!id) {
        navigate(`/editor/${cvId}`);
      }
      alert('CV sauvegardé avec succès !');
    } catch (error) {
      console.error('Save error:', error);
      alert('Erreur lors de la sauvegarde.');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/dashboard')} className="text-gray-500 hover:text-gray-700">
            ← Tableau de bord
          </button>
          <input
            value={cvData.title}
            onChange={(e) => setCVData({ title: e.target.value })}
            className="text-lg font-bold bg-transparent border-b border-transparent hover:border-gray-300 focus:border-primary-500 outline-none px-1"
          />
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-primary-600 text-white rounded-full font-bold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200"
          >
            Sauvegarder
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Editor (Left) */}
        <div className="w-1/2 overflow-y-auto p-8 space-y-8 pb-24">
          <TemplateSelector />
          <PersonalInfoForm />
          <ExperienceForm />
          <EducationForm />
          <SkillsForm />
        </div>

        {/* Preview (Right) */}
        <div className="w-1/2 bg-gray-200 overflow-y-auto p-12">
          <PreviewContainer />
        </div>
      </div>
    </div>
  );
};

export default EditorPage;
