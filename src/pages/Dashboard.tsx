import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import { logOut } from '../services/auth';
import { fetchUserCVs, deleteCV, duplicateCV } from '../services/cvService';
import { useCVStore } from '../store/useCVStore';
import type { CVData } from '../types/cv';
import { Plus, LogOut, FileText, Trash2, Copy, Edit } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [cvs, setCvs] = useState<CVData[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { setCVData, resetCV } = useCVStore();

  const user = auth.currentUser;

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const loadCVs = async () => {
      try {
        const data = await fetchUserCVs(user.uid);
        setCvs(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadCVs();
  }, [user, navigate]);

  const handleCreate = () => {
    resetCV();
    navigate('/editor');
  };

  const handleEdit = (cv: CVData) => {
    setCVData(cv);
    navigate('/editor');
  };

  const handleDelete = async (id: string) => {
    if (!user || !window.confirm('Supprimer ce CV ?')) return;
    await deleteCV(user.uid, id);
    setCvs(cvs.filter(c => c.id !== id));
  };

  const handleDuplicate = async (cv: CVData) => {
    if (!user) return;
    await duplicateCV(user.uid, cv);
    const data = await fetchUserCVs(user.uid);
    setCvs(data);
  };

  const handleLogout = async () => {
    await logOut();
    navigate('/login');
  };

  if (loading) return <div className="flex items-center justify-center h-screen">Chargement...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">Mes CV</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">{user?.email}</span>
          <button onClick={handleLogout} className="text-gray-500 hover:text-red-600">
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <button
            onClick={handleCreate}
            className="h-64 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center gap-3 text-gray-500 hover:border-blue-500 hover:text-blue-500 transition bg-white"
          >
            <Plus size={40} />
            <span className="font-bold">Créer un nouveau CV</span>
          </button>

          {cvs.map((cv) => (
            <div key={cv.id} className="bg-white rounded-xl shadow-sm border p-6 flex flex-col h-64 relative group">
              <div className="flex-grow">
                <div className="flex items-start justify-between">
                  <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
                    <FileText size={24} />
                  </div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{cv.templateId}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mt-4 truncate">{cv.title}</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Modifié le {new Date(cv.updatedAt).toLocaleDateString()}
                </p>
              </div>

              <div className="flex justify-between items-center border-t pt-4">
                <button
                  onClick={() => handleEdit(cv)}
                  className="flex items-center gap-1.5 text-blue-600 font-bold text-sm hover:underline"
                >
                  <Edit size={16} /> Éditer
                </button>
                <div className="flex gap-3">
                  <button onClick={() => handleDuplicate(cv)} className="text-gray-400 hover:text-blue-600">
                    <Copy size={18} />
                  </button>
                  <button onClick={() => handleDelete(cv.id!)} className="text-gray-400 hover:text-red-600">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
