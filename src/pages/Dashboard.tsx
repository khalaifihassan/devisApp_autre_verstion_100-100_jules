import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { cvService } from '../services/cvService';
import type { CVData } from '../types/cv';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Plus, FileText, Trash2, Copy, LogOut } from 'lucide-react';

export const Dashboard = () => {
  const [cvs, setCvs] = useState<CVData[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const loadCVs = async () => {
      try {
        const data = await cvService.getCVs(user.uid);
        setCvs(data);
      } catch (err) {
        console.error("Erreur chargement CVs", err);
      } finally {
        setLoading(false);
      }
    };

    loadCVs();
  }, [user, navigate]);

  const handleCreateNew = () => {
    navigate('/editor/new');
  };

  const handleLogout = async () => {
    await authService.logOut();
    navigate('/login');
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce CV ?')) {
      await cvService.deleteCV(id);
      setCvs(cvs.filter(cv => cv.id !== id));
    }
  };

  const handleDuplicate = async (cv: CVData) => {
    const newId = await cvService.duplicateCV(cv);
    const newCV = await cvService.getCVById(newId);
    if (newCV) setCvs([...cvs, newCV]);
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen">Chargement...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-primary-600">CV.fr - Tableau de bord</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">{user?.email}</span>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Déconnexion
          </Button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Mes CV</h2>
          <Button onClick={handleCreateNew}>
            <Plus className="w-5 h-5 mr-2" />
            Créer un nouveau CV
          </Button>
        </div>

        {cvs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-lg border-2 border-dashed border-gray-300">
            <FileText className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900">Aucun CV pour le moment</h3>
            <p className="text-gray-600 mb-6">Commencez par créer votre premier curriculum vitae professionnel.</p>
            <Button onClick={handleCreateNew}>Créer mon premier CV</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cvs.map(cv => (
              <Card key={cv.id} className="hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary-100 rounded text-primary-600">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 truncate max-w-[150px]">{cv.title}</h3>
                      <p className="text-xs text-gray-500">Mis à jour le {new Date(cv.updatedAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-6">
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => navigate(`/editor/${cv.id}`)}>
                    Modifier
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDuplicate(cv)}>
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50" onClick={() => handleDelete(cv.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
