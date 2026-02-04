import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import PersonalInfoForm from './components/forms/PersonalInfoForm';
import ExperienceForm from './components/forms/ExperienceForm';
import EducationForm from './components/forms/EducationForm';
import SkillsForm from './components/forms/SkillsForm';
import CVPreview from './components/CVPreview';
import { exportToPDF } from './services/pdfService';
import { saveCV } from './services/cvService';
import { auth } from './services/firebase';
import { useCVStore } from './store/useCVStore';
import './i18n/config';

const Editor: React.FC = () => {
  const { cvData, setTemplate, setThemeColor } = useCVStore();
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const handleSave = async () => {
    const user = auth.currentUser;
    if (!user) {
      alert('Veuillez vous connecter pour sauvegarder.');
      navigate('/login');
      return;
    }

    setSaving(true);
    try {
      await saveCV(user.uid, cvData);
      alert('CV Sauvegardé !');
    } catch (err) {
      console.error(err);
      alert('Erreur lors de la sauvegarde.');
    } finally {
      setSaving(false);
    }
  };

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
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-100">
      <div className="w-full lg:w-1/2 p-4 lg:p-8 overflow-y-auto max-h-screen border-r border-gray-200">
        <div className="max-w-2xl mx-auto space-y-8">
          <header className="flex flex-col gap-4 mb-8">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">CV Builder</h1>
              <div className="flex gap-2">
                <button onClick={() => navigate('/dashboard')} className="btn bg-gray-200 text-gray-700">Mes CV</button>
                <button onClick={handleSave} disabled={saving} className="btn btn-primary">
                  {saving ? 'Sauvegarde...' : 'Sauvegarder'}
                </button>
                <button onClick={() => exportToPDF('cv-preview-content')} className="btn bg-emerald-600 text-white hover:bg-emerald-700">
                  Export PDF
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 items-center bg-white p-3 rounded-lg shadow-sm">
              <span className="text-sm font-medium text-gray-500 mr-2">Modèle :</span>
              {templates.map(t => (
                <button
                  key={t.id}
                  onClick={() => setTemplate(t.id)}
                  className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                    cvData.templateId === t.id
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {t.name}
                </button>
              ))}
              <div className="ml-auto flex items-center gap-2">
                <span className="text-sm font-medium text-gray-500">Couleur :</span>
                <input
                  type="color"
                  value={cvData.theme.primaryColor}
                  onChange={(e) => setThemeColor(e.target.value)}
                  className="w-6 h-6 rounded cursor-pointer border-none"
                />
              </div>
            </div>
          </header>

          <PersonalInfoForm />
          <ExperienceForm />
          <EducationForm />
          <SkillsForm />
        </div>
      </div>

      <div className="w-full lg:w-1/2 bg-gray-300 p-4 flex items-start justify-center overflow-y-auto max-h-screen">
        <CVPreview />
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/editor" element={<Editor />} />
        <Route path="/" element={<Navigate to="/editor" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
