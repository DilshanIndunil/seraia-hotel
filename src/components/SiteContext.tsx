"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Locale } from "@/data/brand";

export type ThemeMode = "light" | "dark";

interface SiteContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const SiteContext = createContext<SiteContextValue>({
  theme: "light",
  toggleTheme: () => {},
  locale: "en",
  setLocale: () => {},
});

function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  root.setAttribute("data-theme", mode);
  if (mode === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("seraia-theme") as ThemeMode | null;
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      applyTheme(savedTheme);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
      applyTheme("dark");
    } else {
      applyTheme("light");
    }

    const savedLocale = window.localStorage.getItem("seraia-locale") as Locale | null;
    if (savedLocale === "en" || savedLocale === "si" || savedLocale === "fr") {
      setLocaleState(savedLocale);
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "light" ? "dark" : "light";
      applyTheme(next);
      window.localStorage.setItem("seraia-theme", next);
      return next;
    });
  };

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem("seraia-locale", next);
  };

  return (
    <SiteContext.Provider value={{ theme, toggleTheme, locale, setLocale }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
