import React, { useEffect, useState } from 'react';
import { getUserCVs, deleteCV, saveCV } from '../services/cvService';
import { auth, logOut } from '../services/auth';
import { useNavigate, Link } from 'react-router-dom';
import type { CVData } from '../types/cv';
import { useCVStore } from '../store/useCVStore';

const Dashboard: React.FC = () => {
  const [cvs, setCvs] = useState<CVData[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { loadCV } = useCVStore();

  const user = auth.currentUser;

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchCVs = async () => {
      try {
        const data = await getUserCVs(user.uid);
        setCvs(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCVs();
  }, [user, navigate]);

  const handleDelete = async (id: string) => {
    if (!user || !window.confirm('Supprimer ce CV ?')) return;
    await deleteCV(user.uid, id);
    setCvs(cvs.filter(cv => cv.id !== id));
  };

  const handleEdit = (cv: CVData) => {
    loadCV(cv);
    navigate('/editor');
  };

  const handleDuplicate = async (cv: CVData) => {
    if (!user) return;
    const duplicatedCV = { ...cv, id: undefined, title: `${cv.title} (Copie)` };
    const newId = await saveCV(user.uid, duplicatedCV);
    const newCV = { ...duplicatedCV, id: newId };
    setCvs([...cvs, newCV]);
  };

  const handleLogout = async () => {
    await logOut();
    navigate('/login');
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Chargement...</div>;

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Mes CV</h1>
        <div className="flex gap-2">
          <button onClick={handleLogout} className="btn bg-white border border-gray-300">Déconnexion</button>
          <Link to="/editor" className="btn btn-primary" onClick={() => loadCV({
            title: 'Mon CV',
            templateId: 'modern',
            personalInfo: { firstName: '', lastName: '', email: '', phone: '', address: '', city: '', postalCode: '', country: '', jobTitle: '', summary: '' },
            experiences: [],
            educations: [],
            skills: [],
            languages: [],
            projects: [],
            customSections: [],
            theme: { primaryColor: '#0ea5e9', secondaryColor: '#64748b', fontFamily: 'Inter', fontSize: '14px' }
          })}>
            Créer un nouveau CV
          </Link>
        </div>
      </div>

      {cvs.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-lg shadow-sm border border-dashed border-gray-300">
          <p className="text-gray-500">Vous n'avez pas encore de CV.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cvs.map(cv => (
            <div key={cv.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold mb-2">{cv.title}</h3>
              <p className="text-sm text-gray-500 mb-4">Template: {cv.templateId}</p>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(cv)} className="btn bg-blue-50 text-blue-600 hover:bg-blue-100 flex-1">Éditer</button>
                <button onClick={() => handleDuplicate(cv)} className="btn bg-gray-50 text-gray-600 hover:bg-gray-100">Copier</button>
                <button onClick={() => cv.id && handleDelete(cv.id)} className="btn bg-red-50 text-red-600 hover:bg-red-100">×</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
