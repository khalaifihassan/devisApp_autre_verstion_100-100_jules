import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './i18n/config';
import { EditorPage } from './pages/EditorPage';

// Mock Pages for now
const Login = () => <div className="p-8">Page de Connexion</div>;
const Dashboard = () => <div className="p-8">Tableau de Bord</div>;

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/editor/:id" element={<EditorPage />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
