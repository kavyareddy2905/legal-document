"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../constants/translations';

const LanguageContext = createContext<any>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState('en');

  // Load language from storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('appLanguage') || 'en';
    setLang(saved);
  }, []);

  const changeLanguage = (newLang: string) => {
    setLang(newLang);
    localStorage.setItem('appLanguage', newLang);
  };

  // The 't' object contains all strings for the selected language
  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <LanguageContext.Provider value={{ lang, t, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);