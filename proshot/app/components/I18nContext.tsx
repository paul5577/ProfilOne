"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { SupportedLang, TranslationResource, translations, LANGUAGES } from "../lib/translations";

interface I18nContextProps {
  locale: SupportedLang;
  t: (key: keyof TranslationResource, params?: Record<string, string | number>) => string;
  changeLocale: (lang: SupportedLang) => void;
  supportedLanguages: typeof LANGUAGES;
}

const I18nContext = createContext<I18nContextProps | undefined>(undefined);

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocale] = useState<SupportedLang>("en");

  useEffect(() => {
    // 1. Check LocalStorage
    const saved = localStorage.getItem("proshot_locale") as SupportedLang;
    if (saved && translations[saved]) {
      setLocale(saved);
    }
  }, []);

  const changeLocale = (lang: SupportedLang) => {
    if (translations[lang]) {
      setLocale(lang);
      localStorage.setItem("proshot_locale", lang);
    }
  };

  const t = (key: keyof TranslationResource, params?: Record<string, string | number>): string => {
    const resource = translations[locale] || translations["en"];
    let text = resource[key] || translations["en"][key] || String(key);

    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        text = text.replace(new RegExp(`{${k}}`, "g"), String(v));
      });
    }
    return text;
  };

  return (
    <I18nContext.Provider value={{ locale, t, changeLocale, supportedLanguages: LANGUAGES }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
};
