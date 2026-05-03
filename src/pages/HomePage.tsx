import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/UI';
import { FileText, Zap, Shield, Globe } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white pt-20 pb-32">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">
            Créez un CV professionnel <br />en quelques minutes.
          </h1>
          <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
            Utilisez nos modèles optimisés pour les recruteurs et décrochez l'emploi de vos rêves.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/editor">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Créer mon CV maintenant
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="ghost" className="text-white border border-white/30 hover:bg-white/10">
                Se connecter
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-6">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Rapide et simple</h3>
              <p className="text-gray-600 leading-relaxed">
                Notre éditeur intuitif vous guide étape par étape pour remplir vos informations sans stress.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                <FileText size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">7 Modèles Pro</h3>
              <p className="text-gray-600 leading-relaxed">
                Des designs variés adaptés à tous les secteurs : du corporatif au créatif, en passant par la tech.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-6">
                <Globe size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Export PDF</h3>
              <p className="text-gray-600 leading-relaxed">
                Téléchargez votre CV au format PDF haute résolution, prêt à être envoyé aux recruteurs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
