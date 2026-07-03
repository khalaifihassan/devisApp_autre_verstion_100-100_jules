import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Plus,
  FileText,
  MoreVertical,
  Download,
  Trash2,
  Copy,
  LogOut,
  User as UserIcon
} from 'lucide-react';
import { auth } from '../services/firebase';
import { logOut } from '../services/authService';
import { getUserCVs, deleteCV, duplicateCV } from '../services/cvService';
import { CVData } from '../types/cv';
import { useCVStore } from '../store/useCVStore';
import LanguageSwitcher from '../components/LanguageSwitcher';

const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [cvs, setCvs] = useState<CVData[]>([]);
  const [loading, setLoading] = useState(true);
  const setCV = useCVStore(state => state.setCV);

  useEffect(() => {
    const fetchCVs = async () => {
      if (auth.currentUser) {
        const data = await getUserCVs(auth.currentUser.uid);
        setCvs(data.sort((a, b) => b.lastModified - a.lastModified));
      } else {
        navigate('/login');
      }
      setLoading(false);
    };
    fetchCVs();
  }, [navigate]);

  const handleCreateNew = () => {
    navigate('/editor/new');
  };

  const handleLogout = async () => {
    await logOut();
    navigate('/login');
  };

  const handleDelete = async (id: string) => {
    if (confirm(t('confirm_delete'))) {
      await deleteCV(id);
      setCvs(cvs.filter(cv => cv.id !== id));
    }
  };

  const handleDuplicate = async (cv: CVData) => {
    const newCV = await duplicateCV(cv);
    setCvs([newCV, ...cvs]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <FileText className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold text-gray-900">CV Builder</span>
        </div>

        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full">
            <UserIcon size={16} />
            <span>{auth.currentUser?.email}</span>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
            title={t('logout')}
          >
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900">{t('my_cvs')}</h1>
          <button
            onClick={handleCreateNew}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <Plus size={20} />
            {t('create_new_cv')}
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {cvs.map((cv) => (
              <div
                key={cv.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group"
              >
                <div
                  className="h-48 bg-gray-100 flex items-center justify-center cursor-pointer relative overflow-hidden"
                  onClick={() => navigate(`/editor/${cv.id}`)}
                >
                  <FileText size={48} className="text-gray-300 group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors" />
                </div>

                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-900 truncate pr-4">{cv.title}</h3>
                    <div className="relative">
                      {/* Simple actions menu for brevity */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleDuplicate(cv)}
                          className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded"
                          title={t('duplicate')}
                        >
                          <Copy size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(cv.id)}
                          className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
                          title={t('delete')}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400">
                    {t('last_modified')}: {new Date(cv.lastModified).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}

            {cvs.length === 0 && (
              <div className="col-span-full py-20 text-center bg-white rounded-2xl border-2 border-dashed border-gray-200">
                <FileText size={64} className="mx-auto text-gray-200 mb-4" />
                <p className="text-gray-500 font-medium">{t('no_cv_yet')}</p>
                <button
                  onClick={handleCreateNew}
                  className="mt-4 text-blue-600 font-bold hover:underline"
                >
                  {t('create_first_cv')}
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
