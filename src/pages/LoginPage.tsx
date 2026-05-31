import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { logIn } from '../services/authService';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await logIn(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError("Erreur lors de la connexion. Vérifiez vos identifiants.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-2xl font-bold text-center mb-6">Connexion</h1>
        {error && <div className="bg-red-100 text-red-600 p-3 rounded mb-4 text-sm">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Mot de passe"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" className="w-full">Se connecter</Button>
        </form>
        <div className="mt-6 text-center space-y-4">
          <p className="text-sm text-gray-600">
            Pas encore de compte ? <Link to="/register" className="text-blue-600 hover:underline">S'inscrire</Link>
          </p>
          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t"></span></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-gray-500">Ou</span></div>
          </div>
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => navigate('/editor/guest')}
          >
            Utiliser sans compte
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
