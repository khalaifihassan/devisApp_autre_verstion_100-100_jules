import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCVStore } from '../store/useCVStore';
import { cvService } from '../services/cvService';
import { authService } from '../services/auth';
import { auth } from '../services/firebase';
import { Button } from '../components/ui/Button';
import { Plus, Copy, Trash2, Edit3, LogOut, FileText } from 'lucide-react';
import type { CVData } from '../types';
import { LanguageSwitcher } from '../components/ui/LanguageSwitcher';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { setCVData, resetCV } = useCVStore();
  const [cvs, setCvs] = useState<CVData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = authService.onAuthChange(async (user) => {
      if (user) {
        const userCvs = await cvService.getUserCVs(user.uid);
        setCvs(userCvs);
      } else {
        navigate('/login');
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleCreate = () => {
    resetCV();
    navigate('/editor');
  };

  const handleEdit = (cv: CVData) => {
    setCVData(cv);
    navigate('/editor');
  };

  const handleDelete = async (cvId: string) => {
    if (window.confirm('Supprimer ce CV ?')) {
      const user = auth.currentUser;
      if (user) {
        await cvService.deleteCV(user.uid, cvId);
        setCvs(cvs.filter(c => c.id !== cvId));
      }
    }
  };

  const handleDuplicate = async (cv: CVData) => {
    const user = auth.currentUser;
    if (user) {
      await cvService.duplicateCV(user.uid, cv);
      const updatedCvs = await cvService.getUserCVs(user.uid);
      setCvs(updatedCvs);
    }
  };

  const handleLogout = async () => {
    await authService.logOut();
    navigate('/login');
  };

  if (loading) return <div className="flex items-center justify-center h-screen">Chargement...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6 sm:p-10">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mes CV</h1>
            <p className="text-gray-500 mt-1">Gérez et créez vos curriculum vitae</p>
          </div>
          <div className="flex gap-4 items-center">
            <LanguageSwitcher />
            <Button onClick={handleCreate}><Plus size={20} className="mr-2" /> Nouveau CV</Button>
            <Button variant="outline" onClick={handleLogout}><LogOut size={18} /></Button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cvs.map((cv) => (
            <div key={cv.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
              <div className="aspect-[210/297] bg-gray-100 relative flex items-center justify-center p-4">
                 <FileText size={64} className="text-gray-300" />
                 <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <Button size="sm" variant="primary" onClick={() => handleEdit(cv)}><Edit3 size={16} /></Button>
                    <Button size="sm" variant="secondary" onClick={() => handleDuplicate(cv)}><Copy size={16} /></Button>
                    <Button size="sm" variant="danger" onClick={() => handleDelete(cv.id)}><Trash2 size={16} /></Button>
                 </div>
              </div>
              <div className="p-4 border-t">
                <h3 className="font-bold text-gray-800 truncate">{cv.title}</h3>
                <p className="text-xs text-gray-400 mt-1">Modifié le {new Date(cv.updatedAt).toLocaleDateString()}</p>
              </div>
            </div>
          ))}

          {cvs.length === 0 && (
            <div className="col-span-full py-20 text-center border-2 border-dashed border-gray-200 rounded-2xl">
               <FileText size={48} className="mx-auto text-gray-300 mb-4" />
               <h2 className="text-lg font-medium text-gray-600">Aucun CV trouvé</h2>
               <p className="text-gray-400 mb-6">Commencez par créer votre premier curriculum vitae.</p>
               <Button onClick={handleCreate}>Créer un CV maintenant</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
