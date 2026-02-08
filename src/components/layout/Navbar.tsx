import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../../services/firebase';
import { logOut } from '../../services/auth';

const Navbar: React.FC = () => {
  const user = auth.currentUser;
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logOut();
    navigate('/');
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 px-8 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-black text-primary-600 tracking-tight">
          CV<span className="text-gray-900">.builder</span>
        </Link>
        <div className="flex items-center gap-8">
          <Link to="/" className="text-sm font-bold text-gray-600 hover:text-primary-600 transition-colors">Accueil</Link>
          <a href="#templates" className="text-sm font-bold text-gray-600 hover:text-primary-600 transition-colors">Modèles</a>
          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/dashboard" className="text-sm font-bold text-gray-900">Tableau de bord</Link>
              <button
                onClick={handleLogout}
                className="px-5 py-2 bg-gray-900 text-white text-sm font-bold rounded-full hover:bg-gray-800 transition-all"
              >
                Déconnexion
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm font-bold text-gray-900">Connexion</Link>
              <Link
                to="/login"
                className="px-5 py-2 bg-primary-600 text-white text-sm font-bold rounded-full hover:bg-primary-700 transition-all shadow-lg shadow-primary-200"
              >
                Commencer gratuitement
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
