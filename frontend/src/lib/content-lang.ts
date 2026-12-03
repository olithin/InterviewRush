"use client";

import { useCallback, useEffect, useState } from "react";

export type ContentLang = "en" | "ru";

export const CONTENT_LANG_STORAGE_KEY = "qaquest:content-lang";

export function isContentLang(value: unknown): value is ContentLang {
  return value === "en" || value === "ru";
}

export function readStoredContentLang(): ContentLang {
  if (typeof window === "undefined") {
    return "en";
  }
  try {
    const raw = window.localStorage.getItem(CONTENT_LANG_STORAGE_KEY);
    return isContentLang(raw) ? raw : "en";
  } catch {
    return "en";
  }
}

export function writeStoredContentLang(lang: ContentLang): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(CONTENT_LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore quota / private mode failures.
  }
}

/** Pick preferred text; fall back to the other language when empty. */
export function pickLocalizedText(
  lang: ContentLang,
  english: string,
  russian: string
): { text: string; usedLang: ContentLang; fellBack: boolean } {
  const en = english.trim();
  const ru = russian.trim();
  if (lang === "en") {
    if (en) {
      return { text: en, usedLang: "en", fellBack: false };
    }
    if (ru) {
      return { text: ru, usedLang: "ru", fellBack: true };
    }
    return { text: "", usedLang: "en", fellBack: false };
  }
  if (ru) {
    return { text: ru, usedLang: "ru", fellBack: false };
  }
  if (en) {
    return { text: en, usedLang: "en", fellBack: true };
  }
  return { text: "", usedLang: "ru", fellBack: false };
}

export function useContentLang() {
  const [lang, setLangState] = useState<ContentLang>("en");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLangState(readStoredContentLang());
    setReady(true);
  }, []);

  const setLang = useCallback((next: ContentLang) => {
    setLangState(next);
    writeStoredContentLang(next);
  }, []);

  return { lang, setLang, ready };
}
