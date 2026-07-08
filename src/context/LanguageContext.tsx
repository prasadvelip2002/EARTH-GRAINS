"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import en from "../locales/en.json";
import ka from "../locales/ka.json";
import ta from "../locales/ta.json";
import hi from "../locales/hi.json";

export type Language = "en" | "ka" | "ta" | "hi";
export type Dictionary = typeof en;

const dictionaries: Record<Language, Dictionary> = {
  en,
  ka,
  ta,
  hi,
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (section: keyof Dictionary, key: string) => any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("earth-grains-lang") as Language;
    if (stored && ["en", "ka", "ta", "hi"].includes(stored)) {
      setLanguageState(stored);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("earth-grains-lang", lang);
  };

  const t = (section: keyof Dictionary, key: string) => {
    // If not mounted, we just render English to avoid hydration mismatch
    // But since Next.js replaces HTML, it might cause a small flicker anyway if stored is different.
    const currentLang = mounted ? language : "en";
    const dict = dictionaries[currentLang][section] as any;
    if (!dict) return key;
    return dict[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
