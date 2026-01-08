import { useEffect } from 'react';
import { onAuthStateChange } from '../services/authService';
import { useUserStore } from '../store/userStore';

export const useAuth = () => {
  const { setUser, setLoading } = useUserStore();

  useEffect(() => {
    setLoading(true);
    const unsubscribe = onAuthStateChange((user) => {
      setUser(user);
      setLoading(false);
    });

    // Nettoyage de l'abonnement lors du démontage du composant
    return () => unsubscribe();
  }, [setUser, setLoading]);

  return useUserStore();
};
