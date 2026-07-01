import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { cvService } from '../services/cvService';
import { CVData } from '../types/cv';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Plus, LogOut, FileText, Trash2, Copy, Edit } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

export const Dashboard: React.FC = () => {
  const [cvs, setCvs] = useState<CVData[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchCVs = async () => {
      try {
        const data = await cvService.getUserCVs(user.uid);
        setCvs(data);
      } catch (error) {
        console.error('Error fetching CVs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCVs();
  }, [user, navigate]);

  const handleCreateNew = () => {
    navigate('/editor');
  };

  const handleEdit = (id: string) => {
    navigate(`/editor/${id}`);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce CV ?')) {
      await cvService.deleteCV(id);
      setCvs(cvs.filter(cv => cv.id !== id));
    }
  };

  const handleDuplicate = async (cv: CVData) => {
    const newCV = await cvService.duplicateCV(cv);
    setCvs([...cvs, newCV]);
  };

  const handleLogout = async () => {
    await authService.logOut();
    navigate('/login');
  };

  if (loading) return <div className="flex items-center justify-center h-screen">Chargement...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">CV Builder</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">{user?.email}</span>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut size={16} className="mr-2" /> Quitter
          </Button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Mes CV</h2>
          <Button onClick={handleCreateNew}>
            <Plus size={18} className="mr-2" /> Créer un nouveau CV
          </Button>
        </div>

        {cvs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-lg border-2 border-dashed border-gray-300">
            <FileText size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-500">Vous n'avez pas encore de CV. Commencez par en créer un !</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cvs.sort((a, b) => b.updatedAt - a.updatedAt).map((cv) => (
              <Card key={cv.id} className="hover:shadow-md transition-shadow">
                <div className="flex flex-col h-full">
                  <div className="flex-1 mb-4">
                    <h3 className="font-bold text-lg mb-1">{cv.title || 'Sans titre'}</h3>
                    <p className="text-sm text-gray-500">Dernière modification : {new Date(cv.updatedAt).toLocaleDateString()}</p>
                    <div className="mt-4 bg-gray-100 h-32 rounded flex items-center justify-center">
                       <FileText size={32} className="text-gray-400" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => handleEdit(cv.id)}>
                      <Edit size={14} className="mr-1" /> Éditer
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDuplicate(cv)}>
                      <Copy size={14} />
                    </Button>
                    <Button variant="outline" size="sm" className="text-red-600 hover:bg-red-50" onClick={() => handleDelete(cv.id)}>
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
