"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { AudienceType, CurrencyCode } from "@/lib/constants";

export type QcaTheme = "azure" | "amber";

interface PreferencesContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  timezone: string;
  setTimezone: (tz: string) => void;
  audience: AudienceType | "ALL";
  setAudience: (a: AudienceType | "ALL") => void;
  theme: QcaTheme;
  setTheme: (t: QcaTheme) => void;
  toggleTheme: () => void;
  hydrated: boolean;
}

const PreferencesContext = createContext<PreferencesContextValue>({
  currency: "GBP",
  setCurrency: () => {},
  timezone: "Europe/London",
  setTimezone: () => {},
  audience: "ALL",
  setAudience: () => {},
  theme: "azure",
  setTheme: () => {},
  toggleTheme: () => {},
  hydrated: false,
});

function normalizeTheme(val: string | null): QcaTheme {
  if (val === "amber" || val === "prism") return "amber";
  return "azure";
}

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("GBP");
  const [timezone, setTimezoneState] = useState<string>("Europe/London");
  const [audience, setAudienceState] = useState<AudienceType | "ALL">("ALL");
  const [theme, setThemeState] = useState<QcaTheme>("azure");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCurr = localStorage.getItem("qca_currency") as CurrencyCode | null;
      if (savedCurr === "GBP" || savedCurr === "USD" || savedCurr === "AUD" || savedCurr === "INR") {
        setCurrencyState(savedCurr);
      }
      const savedTz = localStorage.getItem("qca_timezone");
      if (savedTz) {
        setTimezoneState(savedTz);
      } else {
        const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (detected) setTimezoneState(detected);
      }
      const savedAud = localStorage.getItem("qca_audience") as AudienceType | "ALL" | null;
      if (savedAud && ["ALL", "SCHOOL", "UNIVERSITY", "PROFESSIONAL"].includes(savedAud)) {
        setAudienceState(savedAud);
      }
      const initialTheme = normalizeTheme(localStorage.getItem("qca_theme"));
      setThemeState(initialTheme);
      document.documentElement.dataset.theme = initialTheme;
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  const setCurrency = (c: CurrencyCode) => {
    setCurrencyState(c);
    try {
      localStorage.setItem("qca_currency", c);
    } catch {}
  };

  const setTimezone = (tz: string) => {
    setTimezoneState(tz);
    try {
      localStorage.setItem("qca_timezone", tz);
    } catch {}
  };

  const setAudience = (a: AudienceType | "ALL") => {
    setAudienceState(a);
    try {
      localStorage.setItem("qca_audience", a);
    } catch {}
  };

  const setTheme = (t: QcaTheme) => {
    setThemeState(t);
    try {
      localStorage.setItem("qca_theme", t);
      document.documentElement.dataset.theme = t;
    } catch {}
  };

  const toggleTheme = () => {
    setTheme(theme === "azure" ? "amber" : "azure");
  };

  return (
    <PreferencesContext.Provider
      value={{
        currency,
        setCurrency,
        timezone,
        setTimezone,
        audience,
        setAudience,
        theme,
        setTheme,
        toggleTheme,
        hydrated,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
