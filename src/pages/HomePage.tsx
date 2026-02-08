import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center space-y-8">
            <h1 className="text-6xl md:text-7xl font-black text-gray-900 tracking-tight">
              Créez un CV qui vous <br />
              <span className="text-primary-600 underline decoration-primary-200 underline-offset-8">démarque vraiment</span>.
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-gray-600 leading-relaxed">
              Utilisez nos modèles professionnels pour construire votre carrière.
              Simple, rapide et entièrement personnalisable.
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => navigate('/editor')}
                className="px-8 py-4 bg-primary-600 text-white text-lg font-black rounded-2xl hover:bg-primary-700 transition-all shadow-xl shadow-primary-200"
              >
                Créer mon CV maintenant
              </button>
              <button
                onClick={() => document.getElementById('templates')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-white text-gray-900 text-lg font-black rounded-2xl border-2 border-gray-100 hover:border-primary-100 transition-all"
              >
                Voir les modèles
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Templates Preview Section */}
      <section id="templates" className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Choisissez un modèle</h2>
            <p className="text-gray-600">7 designs conçus par des experts en recrutement.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['Moderne', 'Professionnel', 'Minimaliste', 'Créatif', 'Étudiant', 'Tech', 'Classique'].map((name, i) => (
              <div key={i} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100">
                <div className="aspect-[3/4] bg-gray-200 relative">
                  <div className="absolute inset-0 bg-primary-600/0 group-hover:bg-primary-600/10 transition-colors"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => navigate('/editor')}
                      className="px-6 py-2 bg-white text-primary-600 font-bold rounded-full shadow-lg"
                    >
                      Utiliser ce modèle
                    </button>
                  </div>
                </div>
                <div className="p-4 text-center font-bold text-gray-800">{name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12 text-center text-gray-500 text-sm">
        <p>© 2024 CV Builder Clone. Inspiré par CV.fr. Fait avec ❤️ pour votre carrière.</p>
      </footer>
    </div>
  );
};

export default HomePage;
