import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { cvService } from '../services/cvService';
import { auth } from '../services/firebase';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Plus, Edit, Copy, Trash2, LogOut, FileText } from 'lucide-react';
import type { CVData } from '../types/cv';

const Dashboard: React.FC = () => {
  const [cvs, setCvs] = useState<CVData[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadCvs = async () => {
    const userId = auth.currentUser?.uid;
    if (userId) {
      const data = await cvService.getUserCVs(userId);
      setCvs(data.sort((a, b) => b.updatedAt - a.updatedAt));
    }
    setLoading(false);
  };

  useEffect(() => {
    loadCvs();
  }, []);

  const handleLogout = async () => {
    await authService.logOut();
    navigate('/');
  };

  const handleCreate = () => {
    navigate('/editor/new');
  };

  const handleDuplicate = async (cv: CVData) => {
    await cvService.duplicateCV(cv);
    loadCvs();
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce CV ?')) {
      await cvService.deleteCV(id);
      loadCvs();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">CV</div>
          <h1 className="text-xl font-bold text-slate-800">CV Builder</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-500 font-medium">{auth.currentUser?.email}</span>
          <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2">
            <LogOut size={18} /> Déconnexion
          </Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-slate-800">Mes CV</h2>
          <Button onClick={handleCreate} className="gap-2">
            <Plus size={20} /> Créer un nouveau CV
          </Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : cvs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cvs.map((cv) => (
              <Card key={cv.id} className="group overflow-hidden flex flex-col hover:border-blue-300 transition-colors">
                <div
                  className="h-48 bg-slate-100 flex items-center justify-center border-b border-slate-100 cursor-pointer"
                  onClick={() => navigate(`/editor/${cv.id}`)}
                >
                  <FileText size={48} className="text-slate-300 group-hover:text-blue-200 transition-colors" />
                </div>
                <div className="p-4 flex-1">
                  <h3 className="font-bold text-slate-800 mb-1">{cv.title}</h3>
                  <p className="text-xs text-slate-400 mb-4">
                    Modifié le {new Date(cv.updatedAt).toLocaleDateString()}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      className="flex-1 gap-1"
                      onClick={() => navigate(`/editor/${cv.id}`)}
                    >
                      <Edit size={14} /> Éditer
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-1"
                      onClick={() => handleDuplicate(cv)}
                      title="Dupliquer"
                    >
                      <Copy size={14} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-1 text-slate-400 hover:text-red-500"
                      onClick={() => handleDelete(cv.id)}
                      title="Supprimer"
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center border-dashed border-2">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText size={32} className="text-slate-300" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Aucun CV pour le moment</h3>
            <p className="text-slate-500 mb-6 max-w-sm mx-auto">
              Commencez par créer votre premier CV professionnel en quelques clics.
            </p>
            <Button onClick={handleCreate}>Créer mon premier CV</Button>
          </Card>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
