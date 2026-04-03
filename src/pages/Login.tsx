import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/auth';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (isRegister) {
        await authService.signUp(email, password);
      } else {
        await authService.logIn(email, password);
      }
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-2">CV Builder</h1>
        <p className="text-gray-500 text-center mb-8">
          {isRegister ? 'Créez votre compte gratuitement' : 'Connectez-vous à votre espace'}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="E-mail"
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

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <Button type="submit" className="mt-2">
            {isRegister ? "S'inscrire" : "Se connecter"}
          </Button>

          <p className="text-center text-sm text-gray-500">
            {isRegister ? 'Déjà un compte ?' : 'Pas encore de compte ?'}{' '}
            <button
              type="button"
              className="text-blue-600 font-bold"
              onClick={() => setIsRegister(!isRegister)}
            >
              {isRegister ? 'Se connecter' : "S'inscrire"}
            </button>
          </p>
        </form>

        <div className="mt-8 pt-6 border-t text-center">
           <button
            onClick={() => navigate('/editor')}
            className="text-gray-400 text-sm hover:underline"
           >
              Continuer en mode invité
           </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
