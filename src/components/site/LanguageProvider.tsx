"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import {
  LANG_STORAGE_KEY,
  copy,
  detectBrowserLocale,
  isLocale,
  type Locale,
} from "@/data/i18n";

let memoryLocale: Locale | null = null;

const LanguageContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (typeof copy)["en"];
} | null>(null);

function readLocale(): Locale {
  if (memoryLocale) return memoryLocale;
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    // Ignore blocked storage and fall through to the browser language.
  }
  return detectBrowserLocale(window.navigator.language);
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener("voxxai-lang", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener("voxxai-lang", onStoreChange);
  };
}

function getServerLocale(): Locale {
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocale, getServerLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  function setLocale(next: Locale) {
    memoryLocale = next;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Keep the in-memory choice even if persistence is blocked.
    }
    window.dispatchEvent(new Event("voxxai-lang"));
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: copy[locale] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return value;
}
