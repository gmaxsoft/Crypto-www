"use client";

import React, { createContext, useContext, useMemo } from "react";
import en from "../../i18n/en.json";

type Translations = typeof en;

const I18nContext = createContext<Translations>(en);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const value = useMemo(() => en, []);
  return (
    <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
  );
}

export function useTranslations() {
  const context = useContext(I18nContext);
  if (!context) {
    return en;
  }
  return context;
}
