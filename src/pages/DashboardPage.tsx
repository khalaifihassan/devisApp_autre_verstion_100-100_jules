import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/UI';
import { Plus, FileText, MoreVertical, Copy, Trash2, Edit2 } from 'lucide-react';

const DashboardPage: React.FC = () => {
  // Mock data pour les CV
  const cvs = [
    { id: '1', title: 'CV Développeur Fullstack', updatedAt: 'Il y a 2 jours', template: 'Tech' },
    { id: '2', title: 'CV Marketing Manager', updatedAt: 'Il y a 1 semaine', template: 'Modern' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-800">Tableau de Bord</h1>
        <div className="flex gap-4 items-center">
          <span className="text-sm text-gray-500 font-medium">Jean Dupont</span>
          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
            JD
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-8 py-12">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-black text-gray-800">Mes CV</h2>
            <p className="text-gray-500 mt-2">Gérez, éditez et dupliquez vos curriculum vitae</p>
          </div>
          <Link to="/editor">
            <Button className="flex gap-2">
              <Plus size={20} /> Créer un nouveau CV
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cvs.map(cv => (
            <div key={cv.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-shadow">
              <div className="aspect-[3/4] bg-gray-100 flex items-center justify-center p-8 relative">
                <div className="w-full h-full bg-white shadow-lg rounded-sm border border-gray-200 transform group-hover:scale-105 transition-transform origin-bottom flex flex-col p-4 gap-2">
                  <div className="h-4 w-2/3 bg-gray-100" />
                  <div className="h-2 w-full bg-gray-50" />
                  <div className="h-2 w-full bg-gray-50" />
                  <div className="h-2 w-full bg-gray-50" />
                  <div className="mt-auto h-2 w-1/3 bg-gray-100" />
                </div>
                <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Link to="/editor">
                    <Button size="sm" className="shadow-xl">Éditer</Button>
                  </Link>
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-gray-800 truncate max-w-[200px]">{cv.title}</h3>
                    <p className="text-xs text-gray-400 mt-1">Mis à jour {cv.updatedAt}</p>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50">
                    <MoreVertical size={18} />
                  </button>
                </div>

                <div className="flex gap-2 border-t pt-4">
                  <button className="flex-1 flex items-center justify-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-600 py-2">
                    <Copy size={16} /> Dupliquer
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 text-sm font-semibold text-gray-600 hover:text-red-600 py-2">
                    <Trash2 size={16} /> Supprimer
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* New CV Empty State */}
          <Link
            to="/editor"
            className="border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center p-12 text-gray-400 hover:border-blue-300 hover:text-blue-400 transition-colors group"
          >
            <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mb-4 group-hover:bg-blue-50 transition-colors">
              <Plus size={32} />
            </div>
            <span className="font-bold">Créer un nouveau CV</span>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
