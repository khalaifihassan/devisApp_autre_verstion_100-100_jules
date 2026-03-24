import React, { useEffect } from 'react';
import { useCVStore } from '../store/useCVStore';
import CVRenderer from '../templates/CVRenderer';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card, { CardContent } from '../components/ui/Card';
import { Plus, Trash2, ChevronLeft, Save, Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { auth } from '../services/firebase';
import { saveCV } from '../services/cvService';
import { exportToPDF } from '../services/pdfService';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Editor: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    cvData,
    updatePersonalInfo,
    addExperience,
    updateExperience,
    deleteExperience,
    addEducation,
    updateEducation,
    deleteEducation,
    addSkill,
    updateSkill,
    deleteSkill,
    setTemplate
  } = useCVStore();

  const { register, watch } = useForm({
    defaultValues: cvData.personalInfo
  });

  const watchedPersonalInfo = watch();

  // Update store when form changes
  useEffect(() => {
    updatePersonalInfo(watchedPersonalInfo);
  }, [watchedPersonalInfo, updatePersonalInfo]);

  // Auto-save logic
  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      const timer = setTimeout(() => {
        saveCV(user.uid, cvData);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [cvData]);

  const templates = [
    'moderne', 'professionnel', 'minimaliste', 'creatif', 'etudiant', 'tech', 'classique'
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gray-50 flex flex-col"
    >
      <header className="bg-white border-b px-6 py-3 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
            <ChevronLeft className="w-4 h-4 mr-1" />
            Dashboard
          </Button>
          <div className="h-6 w-px bg-gray-200" />
          <h1 className="font-semibold text-gray-700">{cvData.title}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Save className="w-4 h-4 mr-2" />
            {t('save')}
          </Button>
          <Button
            size="sm"
            className="bg-primary-600"
            onClick={() => exportToPDF('cv-preview-container', `${cvData.title}.pdf`)}
          >
            <Download className="w-4 h-4 mr-2" />
            {t('export_pdf')}
          </Button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Sidebar - Form */}
        <div className="w-1/2 overflow-y-auto p-8 border-r bg-white">
          <div className="max-w-2xl mx-auto space-y-10">
            <section className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="bg-primary-100 text-primary-600 p-1.5 rounded-lg">1</span>
                {t('personal_info')}
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Prénom"
                  {...register('firstName')}
                />
                <Input
                  label="Nom"
                  {...register('lastName')}
                />
                <Input
                  label="Titre du poste"
                  className="col-span-2"
                  {...register('jobTitle')}
                />
                <Input
                  label="Email"
                  {...register('email')}
                />
                <Input
                  label="Téléphone"
                  {...register('phone')}
                />
                <div className="col-span-2 space-y-1.5">
                  <label className="text-sm font-medium">Résumé / Profil</label>
                  <textarea
                    className="w-full rounded-md border border-gray-300 p-3 text-sm min-h-[120px] focus:ring-2 focus:ring-primary-500 outline-none"
                    {...register('summary')}
                  />
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <span className="bg-primary-100 text-primary-600 p-1.5 rounded-lg">2</span>
                  {t('experience')}
                </h2>
                <Button variant="outline" size="sm" onClick={addExperience}>
                  <Plus className="w-4 h-4 mr-1" /> Ajouter
                </Button>
              </div>
              <div className="space-y-4">
                {cvData.experiences.map((exp, index) => (
                  <motion.div
                    key={exp.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card>
                      <CardContent className="pt-6 space-y-4">
                        <div className="flex justify-between gap-4">
                          <Input
                            label="Entreprise"
                            value={exp.company}
                            onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                          />
                          <Input
                            label="Poste"
                            value={exp.position}
                            onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                          />
                        </div>
                        <div className="flex justify-between gap-4">
                          <Input
                            label="Date début"
                            value={exp.startDate}
                            onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                          />
                          <Input
                            label="Date fin"
                            value={exp.endDate}
                            onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                          />
                        </div>
                        <textarea
                          placeholder="Description des missions..."
                          className="w-full rounded-md border border-gray-300 p-3 text-sm min-h-[80px] focus:ring-2 focus:ring-primary-500 outline-none"
                          value={exp.description}
                          onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                        />
                        <div className="flex justify-end">
                          <Button variant="ghost" size="sm" className="text-red-500" onClick={() => deleteExperience(exp.id)}>
                            <Trash2 className="w-4 h-4 mr-1" /> Supprimer
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <span className="bg-primary-100 text-primary-600 p-1.5 rounded-lg">3</span>
                  {t('education')}
                </h2>
                <Button variant="outline" size="sm" onClick={addEducation}>
                  <Plus className="w-4 h-4 mr-1" /> Ajouter
                </Button>
              </div>
              <div className="space-y-4">
                {cvData.educations.map((edu) => (
                  <Card key={edu.id}>
                    <CardContent className="pt-6 space-y-4">
                      <Input
                        label="École / Université"
                        value={edu.school}
                        onChange={(e) => updateEducation(edu.id, { school: e.target.value })}
                      />
                      <Input
                        label="Diplôme"
                        value={edu.degree}
                        onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                      />
                      <div className="flex justify-end">
                        <Button variant="ghost" size="sm" className="text-red-500" onClick={() => deleteEducation(edu.id)}>
                          <Trash2 className="w-4 h-4 mr-1" /> Supprimer
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <span className="bg-primary-100 text-primary-600 p-1.5 rounded-lg">4</span>
                  {t('skills')}
                </h2>
                <Button variant="outline" size="sm" onClick={addSkill}>
                  <Plus className="w-4 h-4 mr-1" /> Ajouter
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {cvData.skills.map((skill) => (
                  <div key={skill.id} className="flex gap-2">
                    <Input
                      placeholder="Ex: React"
                      value={skill.name}
                      onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                    />
                    <Button variant="ghost" size="sm" className="text-red-400" onClick={() => deleteSkill(skill.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Right Panel - Preview & Templates */}
        <div className="w-1/2 flex flex-col bg-gray-200 overflow-hidden relative">
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 flex bg-white rounded-full shadow-lg p-1 border border-gray-300">
            {templates.map((tid) => (
              <button
                key={tid}
                onClick={() => setTemplate(tid)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  cvData.templateId === tid
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                {t(tid)}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-12 pt-20">
            <motion.div
              layout
              className="max-w-[210mm] mx-auto origin-top"
            >
              <CVRenderer data={cvData} templateId={cvData.templateId} />
            </motion.div>
          </div>
        </div>
      </main>
    </motion.div>
  );
};

export default Editor;
