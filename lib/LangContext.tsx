"use client";

import { createContext, useContext, useEffect } from "react";
import { getDict, type Dict, type Lang } from "./i18n";

const LangContext = createContext<Dict>(getDict("pl"));

/** Provides the interface dictionary for the chosen language (from the ?lang= parameter). */
export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <LangContext.Provider value={getDict(lang)}>{children}</LangContext.Provider>;
}

export function useDict(): Dict {
  return useContext(LangContext);
}
