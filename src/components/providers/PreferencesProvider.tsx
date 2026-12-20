"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { AudienceType, CurrencyCode } from "@/lib/constants";

interface PreferencesContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  timezone: string;
  setTimezone: (tz: string) => void;
  audience: AudienceType | "ALL";
  setAudience: (a: AudienceType | "ALL") => void;
  hydrated: boolean;
}

const PreferencesContext = createContext<PreferencesContextValue>({
  currency: "GBP",
  setCurrency: () => {},
  timezone: "Europe/London",
  setTimezone: () => {},
  audience: "ALL",
  setAudience: () => {},
  hydrated: false,
});

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("GBP");
  const [timezone, setTimezoneState] = useState<string>("Europe/London");
  const [audience, setAudienceState] = useState<AudienceType | "ALL">("ALL");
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

  return (
    <PreferencesContext.Provider
      value={{ currency, setCurrency, timezone, setTimezone, audience, setAudience, hydrated }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
