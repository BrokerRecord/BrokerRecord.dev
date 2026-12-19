"use client";
import { useEffect, useState } from "react";

import type { Lang } from "./types";
export type { Lang, L } from "./types";

export function useLang() {
  const [lang, setLang] = useState<Lang>("fr");
  useEffect(() => {
    try {
      const s = localStorage.getItem("awa-lang");
      setLang(s === "en" || s === "fr" ? s : navigator.language.startsWith("fr") ? "fr" : "en");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("awa-lang", lang); } catch {}
  }, [lang]);
  return { lang, setLang };
}
