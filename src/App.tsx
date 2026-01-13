// src/App.tsx
import DashboardPage from './pages/DashboardPage';

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <header className="bg-white shadow p-4">
        <h1 className="text-3xl font-bold text-center text-gray-800">CV.fr Clone</h1>
      </header>
      <main className="p-8">
        {/* Pour l'instant, nous affichons la page du tableau de bord par défaut. */}
        {/* Le routage sera ajouté ultérieurement. */}
        <DashboardPage />
      </main>
    </div>
  );
}

export default App;
