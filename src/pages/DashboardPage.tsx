import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import { getUserCVs, deleteCV, duplicateCV } from '../services/cvService';
import type { CVData } from '../types';
import { logOut } from '../services/auth';

const DashboardPage: React.FC = () => {
  const [cvs, setCvs] = useState<CVData[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadCvs = async () => {
      const user = auth.currentUser;
      if (user) {
        const data = await getUserCVs(user.uid);
        setCvs(data);
      }
      setLoading(false);
    };
    loadCvs();
  }, []);

  const refreshCvs = async () => {
    const user = auth.currentUser;
    if (user) {
      const data = await getUserCVs(user.uid);
      setCvs(data);
    }
  };

  const handleDelete = async (cvId: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce CV ?')) {
      const user = auth.currentUser;
      if (user) {
        await deleteCV(user.uid, cvId);
        refreshCvs();
      }
    }
  };

  const handleDuplicate = async (cv: CVData) => {
    const user = auth.currentUser;
    if (user) {
      await duplicateCV(user.uid, cv);
      refreshCvs();
    }
  };

  const handleLogout = async () => {
    await logOut();
    navigate('/login');
  };

  if (loading) return <div className="flex items-center justify-center h-screen">Chargement...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center">
        <div className="text-2xl font-black text-primary-600 tracking-tight">
          CV<span className="text-gray-900">.builder</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">{auth.currentUser?.email}</span>
          <button
            onClick={handleLogout}
            className="text-sm font-bold text-gray-500 hover:text-red-600 transition-colors"
          >
            Déconnexion
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mes CV</h1>
            <p className="text-gray-600">Gérez et éditez vos curriculum vitae</p>
          </div>
          <button
            onClick={() => navigate('/editor')}
            className="px-6 py-3 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-200"
          >
            + Créer un nouveau CV
          </button>
        </div>

        {cvs.length === 0 ? (
          <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-20 text-center">
            <div className="text-4xl mb-4">📄</div>
            <h3 className="text-xl font-bold text-gray-900">Aucun CV pour le moment</h3>
            <p className="text-gray-500 mb-6">Commencez par créer votre premier CV professionnel.</p>
            <button
              onClick={() => navigate('/editor')}
              className="text-primary-600 font-bold hover:underline"
            >
              Créer mon premier CV →
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cvs.map((cv) => (
              <div key={cv.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{cv.title}</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Modifié le {new Date(cv.updatedAt).toLocaleDateString()}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/editor/${cv.id}`)}
                      className="flex-1 py-2 bg-primary-50 text-primary-600 font-bold rounded-lg hover:bg-primary-100 transition-colors"
                    >
                      Éditer
                    </button>
                    <button
                      onClick={() => handleDuplicate(cv)}
                      className="px-3 py-2 bg-gray-50 text-gray-600 font-bold rounded-lg hover:bg-gray-100 transition-colors"
                      title="Dupliquer"
                    >
                      👯
                    </button>
                    <button
                      onClick={() => handleDelete(cv.id!)}
                      className="px-3 py-2 bg-gray-50 text-gray-600 font-bold rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors"
                      title="Supprimer"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
