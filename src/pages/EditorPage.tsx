import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PersonalInfoForm } from '../components/editor/PersonalInfoForm';
import { ExperienceForm } from '../components/editor/ExperienceForm';
import { EducationForm } from '../components/editor/EducationForm';
import { SkillsForm } from '../components/editor/SkillsForm';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Save, Download, ArrowLeft, Globe, Palette } from 'lucide-react';
import { useCVStore } from '../store/useCVStore';
import { TemplateRenderer } from '../templates/TemplateRenderer';
import { cvService } from '../services/cvService';
import { pdfService } from '../services/pdfService';
import { auth } from '../services/firebase';
import { useTranslation } from 'react-i18next';

const EditorPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { cv, setCV, setTheme } = useCVStore();
  const { i18n, t } = useTranslation();
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadCV = async () => {
      if (id && id !== 'new' && id !== 'guest') {
        const data = await cvService.getCV(id);
        if (data) {
          setCV(data);
        }
      }
    };
    loadCV();
  }, [id, setCV]);

  const handleDownload = async () => {
    const fileName = `CV_${cv.personalInfo.lastName || 'Export'}.pdf`;
    try {
      await pdfService.generatePDF('cv-template', fileName);
    } catch (error) {
      alert('Erreur lors de la génération du PDF.');
    }
  };

  const handleSave = async () => {
    if (id === 'guest') {
      alert('Veuillez vous connecter pour sauvegarder votre CV dans le cloud.');
      return;
    }

    setSaving(true);
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) {
        alert('Vous devez être connecté.');
        return;
      }
      await cvService.saveCV({ ...cv, userId });
      alert('CV enregistré avec succès !');
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la sauvegarde.');
    } finally {
      setSaving(false);
    }
  };

  const toggleLanguage = () => {
    const newLang = i18n.language === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(newLang);
  };

  return (
    <div className="h-screen bg-slate-100 flex flex-col overflow-hidden">
      {/* Header Éditeur */}
      <header className="bg-white border-b border-slate-200 px-6 py-3 flex justify-between items-center z-20 shadow-sm">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
            <ArrowLeft size={20} className="mr-2" /> {t('back', { defaultValue: 'Retour' })}
          </Button>
          <div className="h-6 w-[1px] bg-slate-200" />
          <h1 className="font-bold text-lg text-slate-700">
            {cv.title || 'Mon CV'}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={toggleLanguage} className="gap-2">
            <Globe size={18} /> {i18n.language.toUpperCase()}
          </Button>
          <div className="h-6 w-[1px] bg-slate-200" />
          <Button variant="secondary" size="sm" onClick={handleSave} isLoading={saving} className="gap-2">
            <Save size={18} /> {t('save')}
          </Button>
          <Button size="sm" className="gap-2" onClick={handleDownload}>
            <Download size={18} /> {t('download')}
          </Button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Barre Latérale Options (facultatif, intégrée à gauche) */}

        {/* Formulaires (Gauche) */}
        <div className="w-1/2 overflow-y-auto p-8 border-r border-slate-200 bg-white shadow-inner">
          <div className="max-w-2xl mx-auto space-y-12 pb-20">
            <section>
              <PersonalInfoForm />
            </section>
            <div className="h-[1px] bg-slate-100" />
            <section>
              <ExperienceForm />
            </section>
            <div className="h-[1px] bg-slate-100" />
            <section>
              <EducationForm />
            </section>
            <div className="h-[1px] bg-slate-100" />
            <section>
              <SkillsForm />
            </section>
          </div>
        </div>

        {/* Aperçu (Droite) */}
        <div className="w-1/2 bg-slate-300 overflow-y-auto p-12 flex flex-col items-center gap-8">
          {/* Sélecteur de Template et Couleur (Flottant ou au top) */}
          <Card className="p-4 flex gap-6 items-center sticky top-0 z-10 shadow-md">
            <div className="flex items-center gap-2">
              <Palette size={18} className="text-slate-500" />
              <input
                type="color"
                value={cv.theme.primaryColor}
                onChange={(e) => setTheme({ primaryColor: e.target.value })}
                className="w-8 h-8 rounded cursor-pointer border-none"
              />
            </div>
            <select
              value={cv.theme.templateId}
              onChange={(e) => setTheme({ templateId: e.target.value })}
              className="bg-slate-50 border border-slate-200 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="moderne">Moderne</option>
              <option value="professionnel">Professionnel</option>
              <option value="minimaliste">Minimaliste</option>
              <option value="creatif">Créatif</option>
              <option value="etudiant">Étudiant</option>
              <option value="tech">Tech</option>
              <option value="classique">Classique</option>
            </select>
          </Card>

          <div className="relative shadow-2xl scale-[0.35] lg:scale-[0.5] xl:scale-[0.7] origin-top transition-transform">
            <TemplateRenderer cv={cv} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default EditorPage;
