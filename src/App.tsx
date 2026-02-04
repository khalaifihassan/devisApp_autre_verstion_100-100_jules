import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Editor } from './pages/Editor';
import { Login } from './pages/auth/Login';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Editor />} />
        <Route path="/login" element={<Login />} />
        {/* Add more routes here */}
      </Routes>
    </Router>
  );
}

export default App;
