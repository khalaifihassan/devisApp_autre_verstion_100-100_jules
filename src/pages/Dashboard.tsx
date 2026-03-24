import React, { useEffect, useState } from 'react';
import { useCVStore } from '../store/useCVStore';
import { auth } from '../services/firebase';
import { fetchUserCVs, deleteCV, duplicateCV } from '../services/cvService';
import type { CVData } from '../types/cv';
import Button from '../components/ui/Button';
import Card, { CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/Card';
import { Plus, Copy, Trash2, FileText, Layout, Clock, Edit3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const [cvs, setCvs] = useState<CVData[]>([]);
  const [loading, setLoading] = useState(true);
  const { setCVData, resetCV } = useCVStore();
  const navigate = useNavigate();

  useEffect(() => {
    const loadCVs = async () => {
      const user = auth.currentUser;
      if (user) {
        try {
          const data = await fetchUserCVs(user.uid);
          setCvs(data);
        } catch (error) {
          console.error("Error loading CVs:", error);
        }
      }
      setLoading(false);
    };
    loadCVs();
  }, []);

  const handleCreateNew = () => {
    resetCV();
    navigate('/editor');
  };

  const handleEdit = (cv: CVData) => {
    setCVData(cv);
    navigate('/editor');
  };

  const handleDelete = async (id: string) => {
    const user = auth.currentUser;
    if (user && window.confirm('Êtes-vous sûr de vouloir supprimer ce CV ?')) {
      await deleteCV(user.uid, id);
      setCvs(cvs.filter(cv => cv.id !== id));
    }
  };

  const handleDuplicate = async (cv: CVData) => {
    const user = auth.currentUser;
    if (user) {
      const newId = await duplicateCV(user.uid, cv);
      const newCV = { ...cv, id: newId, title: `${cv.title} (Copie)` };
      setCvs([newCV, ...cvs]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mes CV</h1>
            <p className="text-gray-500">Gérez vos curriculum vitae et créez-en de nouveaux.</p>
          </div>
          <Button onClick={handleCreateNew} className="shadow-lg">
            <Plus className="w-5 h-5 mr-2" />
            Nouveau CV
          </Button>
        </header>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 bg-gray-200 animate-pulse rounded-xl" />
            ))}
          </div>
        ) : cvs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
            <Layout className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h2 className="text-xl font-semibold text-gray-900">Aucun CV trouvé</h2>
            <p className="text-gray-500 mt-2">Commencez par créer votre premier CV professionnel.</p>
            <Button variant="outline" className="mt-6" onClick={handleCreateNew}>
              Créer mon premier CV
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cvs.map((cv) => (
              <Card key={cv.id} className="group hover:ring-2 hover:ring-primary-500 transition-all duration-300">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="p-2 bg-primary-50 rounded-lg">
                      <FileText className="w-6 h-6 text-primary-600" />
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="sm" onClick={() => handleDuplicate(cv)} title="Dupliquer">
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(cv.id)} className="text-red-500" title="Supprimer">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <CardTitle className="mt-4 text-lg">{cv.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-xs text-gray-400 gap-4 mt-2">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(cv.lastModified).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1 uppercase font-bold text-primary-600/50">
                      {cv.templateId}
                    </span>
                  </div>
                </CardContent>
                <CardFooter className="bg-gray-50/50 border-t rounded-b-xl p-4">
                  <Button variant="outline" className="w-full bg-white" onClick={() => handleEdit(cv)}>
                    <Edit3 className="w-4 h-4 mr-2" />
                    Modifier
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
