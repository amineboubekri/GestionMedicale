import { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';

export function useBackendStatus() {
  const [isOnline, setIsOnline] = useState(true);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/health`, {
          timeout: 2000,
        });
        setIsOnline(response.status === 200);
      } catch (error) {
        setIsOnline(false);
      } finally {
        setChecking(false);
      }
    };

    checkBackend();
    
    // Vérifie chaque 30 secondes
    const interval = setInterval(checkBackend, 30000);

    return () => clearInterval(interval);
  }, []);

  return { isOnline, checking };
}
