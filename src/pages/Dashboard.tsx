import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { cvService } from '../services/cvService';
import { auth } from '../services/firebase';
import { Plus, FileText, Trash2, Copy, Edit2, LogOut } from 'lucide-react';
import type { CVData } from '../types/cv';
import { useCVStore } from '../store/cvStore';

const Dashboard: React.FC = () => {
  const [cvs, setCvs] = useState<CVData[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { setCVData, resetCV } = useCVStore();

  useEffect(() => {
    const fetchCVs = async () => {
      const user = auth.currentUser;
      if (user) {
        const userCvs = await cvService.getUserCVs(user.uid);
        setCvs(userCvs);
      } else {
        navigate('/login');
      }
      setLoading(false);
    };
    fetchCVs();
  }, [navigate]);

  const handleCreate = () => {
    resetCV();
    navigate('/editor');
  };

  const handleEdit = (cv: CVData) => {
    setCVData(cv);
    navigate('/editor');
  };

  const handleDuplicate = async (cv: CVData) => {
    const user = auth.currentUser;
    if (user) {
      const newCv = await cvService.duplicateCV(user.uid, cv);
      setCvs([newCv, ...cvs]);
    }
  };

  const handleDelete = async (cvId: string) => {
    const user = auth.currentUser;
    if (user && window.confirm('Supprimer ce CV ?')) {
      await cvService.deleteCV(user.uid, cvId);
      setCvs(cvs.filter(c => c.id !== cvId));
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Chargement...</div>;

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-12 sticky top-0 z-50">
        <h1 className="font-black text-2xl tracking-tighter text-blue-600">CV.builder</h1>
        <div className="flex items-center gap-6">
          <span className="text-sm font-bold text-slate-500">{auth.currentUser?.email}</span>
          <button
            onClick={() => auth.signOut().then(() => navigate('/login'))}
            className="p-2 text-slate-400 hover:text-red-500 transition-colors"
          >
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-12 py-12">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-black text-slate-900 mb-2">Mes CV</h2>
            <p className="text-slate-500 font-medium">Gérez et dupliquez vos créations</p>
          </div>
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200"
          >
            <Plus size={20} />
            Créer un nouveau CV
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {cvs.map((cv) => (
            <div key={cv.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="h-48 bg-slate-100 flex items-center justify-center relative border-b border-slate-50">
                <FileText size={48} className="text-slate-300 group-hover:text-blue-200 transition-colors" />
                <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-slate-800 mb-1 truncate">{cv.title}</h3>
                <p className="text-xs text-slate-400 font-medium mb-6">Mis à jour le {new Date(cv.updatedAt).toLocaleDateString()}</p>

                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleEdit(cv)}
                    className="flex-1 flex items-center justify-center gap-2 py-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors text-xs font-bold"
                  >
                    <Edit2 size={14} />
                    Éditer
                  </button>
                  <button
                    onClick={() => handleDuplicate(cv)}
                    className="p-2 bg-slate-50 text-slate-400 rounded-lg hover:bg-slate-100 hover:text-slate-600 transition-colors"
                  >
                    <Copy size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(cv.id)}
                    className="p-2 bg-slate-50 text-red-50 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {cvs.length === 0 && (
            <div className="col-span-full py-20 text-center">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText size={32} className="text-slate-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-400">Aucun CV pour le moment</h3>
              <p className="text-slate-400 text-sm mt-1">Commencez par en créer un !</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
