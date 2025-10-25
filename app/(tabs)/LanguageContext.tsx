import { i18n } from '@/app/i18n'; // Using absolute path alias
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface LanguageContextType {
  locale: string;
  setLocale: (locale: string) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // The app will now only support English ('en').
  const [locale, setLocaleState] = useState('en');

  useEffect(() => {
    // Set the locale to English on initial load.
    // The logic for detecting device language is removed as it's no longer needed.
    i18n.locale = 'en';
    setLocaleState('en');
  }, []);

  const setLocale = async (newLocale: string) => {
    // This function is kept for structural integrity but will only handle 'en'.
    // It prevents breaking components that might use it.
    i18n.locale = 'en';
    setLocaleState('en');
    await AsyncStorage.setItem('user-locale', 'en');
  };

  return <LanguageContext.Provider value={{ locale, setLocale }}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};