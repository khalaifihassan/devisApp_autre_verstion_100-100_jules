import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useCVStore } from '../store/useCVStore';
import { PersonalInfoForm } from '../components/editor/PersonalInfoForm';
import { ExperienceForm } from '../components/editor/ExperienceForm';
import { EducationForm } from '../components/editor/EducationForm';
import { SkillsForm } from '../components/editor/SkillsForm';
import { Moderne } from '../templates/Moderne';
import { Professionnel } from '../templates/Professionnel';
import { Minimaliste } from '../templates/Minimaliste';
import { Creatif } from '../templates/Creatif';
import { Etudiant } from '../templates/Etudiant';
import { Tech } from '../templates/Tech';
import { Classique } from '../templates/Classique';
import { exportToPDF } from '../services/pdfService';
import { Button } from '../components/ui/Button';
import { Download, Layout, Palette } from 'lucide-react';

const templates: Record<string, React.FC<{ data: CVData }>> = {
  moderne: Moderne,
  professionnel: Professionnel,
  minimaliste: Minimaliste,
  creatif: Creatif,
  etudiant: Etudiant,
  tech: Tech,
  classique: Classique,
};

export const EditorPage = () => {
  const { t } = useTranslation();
  const { cv, setCV, updateTheme } = useCVStore();
  const [activeTab, setActiveTab] = useState<'content' | 'design'>('content');

  const SelectedTemplate = templates[cv.template] || Moderne;

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Left Panel: Editor */}
      <div className="w-1/2 flex flex-col border-r bg-white">
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab('content')}
            className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 ${
              activeTab === 'content' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'
            }`}
          >
            <Layout size={18} /> Contenu
          </button>
          <button
            onClick={() => setActiveTab('design')}
            className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 ${
              activeTab === 'design' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'
            }`}
          >
            <Palette size={18} /> Design
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {activeTab === 'content' ? (
            <>
              <PersonalInfoForm />
              <ExperienceForm />
              <EducationForm />
              <SkillsForm />
            </>
          ) : (
            <div className="space-y-6">
              <section>
                <h3 className="text-lg font-semibold mb-4">Choisir un modèle</h3>
                <div className="grid grid-cols-2 gap-4">
                  {Object.keys(templates).map((t) => (
                    <button
                      key={t}
                      onClick={() => setCV({ ...cv, template: t })}
                      className={`p-3 border rounded-lg text-sm capitalize transition-all ${
                        cv.template === t ? 'border-blue-600 bg-blue-50 text-blue-600 font-bold' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-4">Couleur principale</h3>
                <div className="flex gap-3">
                  {['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#6366f1', '#18181b'].map((color) => (
                    <button
                      key={color}
                      onClick={() => updateTheme({ primaryColor: color })}
                      className="w-10 h-10 rounded-full border-2 border-white shadow-sm ring-1 ring-gray-200"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-4">Police</h3>
                <div className="flex flex-col gap-2">
                  {['Inter', 'Merriweather', 'Fira Code'].map((font) => (
                    <button
                      key={font}
                      onClick={() => updateTheme({ fontFamily: font })}
                      className={`p-3 border rounded-lg text-left ${
                        cv.theme.fontFamily === font ? 'border-blue-600 bg-blue-50' : 'border-gray-200'
                      }`}
                      style={{ fontFamily: font }}
                    >
                      {font}
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      </div>

      {/* Right Panel: Preview */}
      <div className="w-1/2 flex flex-col items-center bg-gray-500 overflow-y-auto p-12">
        <div className="sticky top-0 mb-8 z-10 w-full flex justify-end px-10">
          <Button
            onClick={() => exportToPDF('cv-preview', `CV_${cv.personalInfo.lastName}`)}
            className="gap-2 shadow-lg"
          >
            <Download size={18} /> {t('common.download')}
          </Button>
        </div>
        <div className="scale-[0.85] origin-top">
          <SelectedTemplate data={cv} />
        </div>
      </div>
    </div>
  );
};
