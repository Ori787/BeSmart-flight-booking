import { useState, useCallback } from 'react';

export const useAppLanguage = () => {
  const [language, setLanguage] = useState('en');

  const changeLanguage = useCallback((newLanguage: string) => {
    setLanguage(newLanguage);
  }, []);

  return { language, changeLanguage };
}; 