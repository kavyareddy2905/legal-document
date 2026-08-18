"use client";
import React, { createContext, useCallback, useContext, useSyncExternalStore } from "react";
import { translations } from "../constants/translations";

type Lang = keyof typeof translations;
type TranslationSet = (typeof translations)["en"] & { back?: string };

type LanguageContextValue = {
  lang: Lang;
  t: TranslationSet;
  changeLanguage: (newLang: string) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getLang(): Lang {
  if (typeof window === "undefined") return "en";
  const saved = localStorage.getItem("appLanguage");
  if (saved === "hi" || saved === "te") return saved;
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getLang, (): Lang => "en");

  const changeLanguage = useCallback((newLang: string) => {
    const next: Lang = newLang === "hi" || newLang === "te" ? newLang : "en";
    localStorage.setItem("appLanguage", next);
    emit();
  }, []);

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, t, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
};
