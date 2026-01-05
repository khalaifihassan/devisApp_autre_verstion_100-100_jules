import { useEffect } from 'react';
import { useAuthStore } from './store/authStore';
import { listenToAuthChanges } from './services/authService';
import { CVEditorPage } from './pages/CVEditorPage';

function App() {
  const { isLoading } = useAuthStore();

  // Listen for auth changes on app startup.
  // This is the single responsibility of the App component now.
  useEffect(() => {
    listenToAuthChanges();
  }, []);

  // Show a global loading indicator while Firebase initializes.
  if (isLoading) {
    return <div className="flex items-center justify-center h-screen text-xl font-bold">Loading...</div>;
  }

  // Delegate all rendering logic to the CVEditorPage.
  // This page will now decide what to show based on the auth state (guest or logged in).
  return <CVEditorPage />;
}

export default App;
