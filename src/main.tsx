import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'

// Composant racine temporaire
function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Clone de CV.fr</h1>
      <p className="text-lg text-gray-600">Initialisation du projet en cours...</p>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
