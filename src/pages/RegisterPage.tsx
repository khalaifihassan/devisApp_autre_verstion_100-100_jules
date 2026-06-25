import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { authService } from '../services/authService';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';

export const RegisterPage = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      setError('');
      await authService.signUp(data.email, data.password);
      navigate('/dashboard');
    } catch (err: any) {
      setError('Erreur lors de l\'inscription. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Créer un compte</h1>
          <p className="text-gray-600">Rejoignez des milliers d'utilisateurs sur CV.fr</p>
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
            {...register('password', {
              required: 'Mot de passe requis',
              minLength: { value: 6, message: 'Minimum 6 caractères' }
            })}
            error={errors.password?.message as string}
          />
          <Input
            label="Confirmer le mot de passe"
            type="password"
            {...register('confirmPassword', {
              validate: (value) => value === watch('password') || 'Les mots de passe ne correspondent pas'
            })}
            error={errors.confirmPassword?.message as string}
          />
          <Button type="submit" className="w-full" isLoading={loading}>
            S'inscrire
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Déjà un compte ? <Link to="/login" className="text-primary-600 font-semibold hover:underline">Se connecter</Link>
        </p>
      </Card>
    </div>
  );
};
