import { useState, useCallback } from 'react';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const executeRequest = useCallback(async (apiFunction, showError = true) => {
    setLoading(true);
    setError('');
    
    try {
      const response = await apiFunction();
      return response;
    } catch (err) {
      const errorMessage = err.message || 'Error desconocido';
      if (showError) {
        setError(errorMessage);
      }
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError('');
  }, []);

  return {
    loading,
    error,
    executeRequest,
    clearError,
    setError
  };
};
