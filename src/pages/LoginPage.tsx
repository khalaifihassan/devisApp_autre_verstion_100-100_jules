import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { authService } from '../services/authService';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';

export const LoginPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      setError('');
      await authService.logIn(data.email, data.password);
      navigate('/dashboard');
    } catch (err: any) {
      setError('Erreur de connexion. Vérifiez vos identifiants.');
    } finally {
      setLoading(false);
    }
  };

  const handleGuestMode = () => {
    navigate('/editor/new');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Connexion</h1>
          <p className="text-gray-600">Accédez à vos CV et gérez vos candidatures</p>
        </div>

        {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">{error}</div>}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email"
            type="email"
            {...register('email', { required: 'Email requis' })}
            error={errors.email?.message as string}
          />
          <Input
            label="Mot de passe"
            type="password"
            {...register('password', { required: 'Mot de passe requis' })}
            error={errors.password?.message as string}
          />
          <Button type="submit" className="w-full" isLoading={loading}>
            Se connecter
          </Button>
        </form>

        <div className="mt-6 space-y-3">
          <Button variant="outline" className="w-full" onClick={handleGuestMode}>
            Utiliser sans compte (Mode invité)
          </Button>
          <p className="text-center text-sm text-gray-600">
            Pas encore de compte ? <Link to="/register" className="text-primary-600 font-semibold hover:underline">S'inscrire</Link>
          </p>
        </div>
      </Card>
    </div>
  );
};
