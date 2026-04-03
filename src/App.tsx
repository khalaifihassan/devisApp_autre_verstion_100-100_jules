import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Editor from './pages/Editor';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import './App.css';
import './i18n/config';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/editor" element={<Editor />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
