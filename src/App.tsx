import { useAuth } from './hooks/useAuth';
import './index.css';

function App() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <h1 className="text-2xl font-bold">Chargement...</h1>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-center">Clone de CV.fr</h1>
      {user ? (
        <p className="text-center text-green-600 mt-4">
          Utilisateur connecté : {user.email}
        </p>
      ) : (
        <p className="text-center text-red-600 mt-4">
          Utilisateur déconnecté
        </p>
      )}
    </div>
  );
}

export default App;
