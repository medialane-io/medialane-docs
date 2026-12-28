"use client";

import { useState, useEffect, useRef } from "react";
import { Globe, X, ChevronDown } from "lucide-react";

const LANGUAGES = [
  { code: "", label: "English (original)" },
  { code: "pt", label: "Português" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "it", label: "Italiano" },
  { code: "zh-CN", label: "中文 (简体)" },
  { code: "zh-TW", label: "中文 (繁體)" },
  { code: "ja", label: "日本語" },
  { code: "ko", label: "한국어" },
  { code: "ar", label: "العربية" },
  { code: "hi", label: "हिन्दी" },
  { code: "ru", label: "Русский" },
  { code: "tr", label: "Türkçe" },
  { code: "nl", label: "Nederlands" },
  { code: "pl", label: "Polski" },
  { code: "id", label: "Bahasa Indonesia" },
  { code: "vi", label: "Tiếng Việt" },
];

const COOKIE = "googtrans";

/** The language Google Translate applies when it loads, or "" for the original English. */
function readLanguage() {
  return document.cookie.match(/(?:^|; )googtrans=\/en\/([^;]+)/)?.[1] ?? "";
}

/** Google also writes the cookie on the domain and its parent, so clearing it covers all of them. */
function saveLanguage(code: string) {
  const { hostname } = window.location;
  const parent = hostname.split(".").slice(-2).join(".");
  for (const domain of ["", `; domain=${hostname}`, `; domain=.${parent}`]) {
    document.cookie = `${COOKIE}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/${domain}`;
  }
  if (code) document.cookie = `${COOKIE}=/en/${code}; path=/`;
}

/** Google Translate edits the page, so it loads only for a chosen language and after React has started. */
function loadGoogleTranslate() {
  if (document.getElementById("google-translate")) return;
  Object.assign(window, {
    googleTranslateInit() {
      const { google } = window as any;
      new google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
    },
  });
  const script = document.createElement("script");
  script.id = "google-translate";
  script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateInit";
  document.body.appendChild(script);
}

export function TranslateButton() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const language = readLanguage();
    if (!language) return;
    setActive(language);
    loadGoogleTranslate();
  }, []);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function select(code: string) {
    saveLanguage(code);
    window.location.reload();
  }

  const activeLabel = LANGUAGES.find((l) => l.code === active)?.label ?? "Translate";
  const isTranslated = active !== "";

  return (
    <div ref={ref} className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {open && (
        <div className="mb-1 w-52 rounded-xl border border-border bg-background overflow-hidden">
          <div className="px-3 py-2 border-b border-border flex items-center justify-between">
            <span className="text-[11px] font-semibold text-muted-foreground">Translate page</span>
            <button onClick={() => setOpen(false)} className="text-muted-foreground">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="max-h-72 overflow-y-auto py-1">
            {LANGUAGES.map(({ code, label }) => (
              <button
                key={code}
                onClick={() => select(code)}
                className={`w-full text-left px-3 py-1.5 text-sm ${
                  active === code ? "text-primary font-medium" : "text-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="px-3 py-2 border-t border-border">
            <p className="text-[10px] text-muted-foreground">Powered by Google Translate</p>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        title="Translate this page"
        className={`flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-medium ${
          isTranslated
            ? "border-transparent bg-primary text-primary-foreground"
            : "border-border bg-background text-foreground"
        }`}
      >
        <Globe className="h-3.5 w-3.5" />
        {isTranslated ? (
          <>
            <span>{activeLabel}</span>
            <ChevronDown className="h-3 w-3" />
          </>
        ) : (
          <span>Translate</span>
        )}
      </button>
    </div>
  );
}
