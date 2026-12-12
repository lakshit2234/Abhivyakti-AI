import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { TargetLanguage, TranslationResult } from "../types/translation";

interface AppStateValue {
  language: TargetLanguage;
  setLanguage: (lang: TargetLanguage) => void;
  lastResult: TranslationResult | null;
  setLastResult: (result: TranslationResult | null) => void;
}

const AppStateContext = createContext<AppStateValue | null>(null);

function readStoredLanguage(): TargetLanguage {
  try {
    const stored = window.localStorage.getItem("abhivyakti:language");
    if (stored === "mr" || stored === "hi") return stored;
  } catch {
    // ignore — storage may be unavailable; fall back to default
  }
  return "mr";
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<TargetLanguage>(readStoredLanguage);
  const [lastResult, setLastResult] = useState<TranslationResult | null>(null);

  const setLanguage = (lang: TargetLanguage) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem("abhivyakti:language", lang);
    } catch {
      // non-fatal — persistence is a convenience only
    }
  };

  const value = useMemo(
    () => ({ language, setLanguage, lastResult, setLastResult }),
    [language, lastResult]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
  return ctx;
}
