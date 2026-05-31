import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import { cvService } from '../services/cvService';
import { useCVStore } from '../store/useCVStore';
import { Button } from '../components/ui/Button';
import { logOut } from '../services/authService';
import type { CVData } from '../types/cv';
import { Plus, LogOut, FileText, Trash2, Copy, Edit2 } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [cvs, setCvs] = useState<CVData[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const resetCV = useCVStore((state) => state.resetCV);

  useEffect(() => {
    const fetchCVs = async () => {
      const user = auth.currentUser;
      if (!user) {
        navigate('/login');
        return;
      }
      try {
        const userCvs = await cvService.getUserCVs(user.uid);
        setCvs(userCvs);
      } catch (error) {
        console.error("Failed to fetch CVs", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCVs();
  }, [navigate]);

  const handleCreateNew = () => {
    resetCV();
    navigate('/editor/new');
  };

  const handleLogout = async () => {
    await logOut();
    navigate('/login');
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce CV ?')) {
      await cvService.deleteCV(id);
      setCvs(cvs.filter(cv => cv.id !== id));
    }
  };

  const handleDuplicate = async (cv: CVData) => {
    const user = auth.currentUser;
    if (!user) return;
    const newId = await cvService.duplicateCV(cv, user.uid);
    const newCV = await cvService.getCV(newId);
    if (newCV) setCvs([...cvs, newCV]);
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Chargement...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
          <FileText size={24} /> CV Builder
        </h1>
        <Button variant="ghost" onClick={handleLogout} className="text-gray-600 gap-2">
          <LogOut size={18} /> Déconnexion
        </Button>
      </nav>

      <main className="max-w-6xl mx-auto p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Mes CV</h2>
            <p className="text-gray-500">Gérez vos curriculum vitae en un seul endroit</p>
          </div>
          <Button onClick={handleCreateNew} className="gap-2">
            <Plus size={20} /> Créer un nouveau CV
          </Button>
        </div>

        {cvs.length === 0 ? (
          <div className="bg-white rounded-xl border-2 border-dashed border-gray-200 p-12 text-center">
            <FileText size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900">Aucun CV pour le moment</h3>
            <p className="text-gray-500 mb-6">Commencez par créer votre premier CV professionnel.</p>
            <Button onClick={handleCreateNew}>Créer mon premier CV</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cvs.map((cv) => (
              <div key={cv.id} className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 truncate max-w-[150px]">{cv.title}</h3>
                    <p className="text-xs text-gray-400">Mis à jour le {new Date(cv.updatedAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleDuplicate(cv)}
                      className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                      title="Dupliquer"
                    >
                      <Copy size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(cv.id)}
                      className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                      title="Supprimer"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="h-40 bg-gray-50 rounded-lg mb-4 flex items-center justify-center border">
                   <span className="text-xs text-gray-400 uppercase font-bold">{cv.theme.templateId}</span>
                </div>

                <Button
                  onClick={() => navigate(`/editor/${cv.id}`)}
                  className="w-full gap-2"
                >
                  <Edit2 size={16} /> Modifier le CV
                </Button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
