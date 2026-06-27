"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

/**
 * Switch-style language toggle (EN ⇄ TH) for the hero top bar. Drives the shared
 * locale store, so every locale-aware component on the page updates in lockstep.
 */
export function LanguageSwitch() {
  const { locale, setLocale } = useLanguage();
  const isThai = locale === "th";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isThai}
      aria-label="Toggle language between English and Thai"
      onClick={() => setLocale(isThai ? "en" : "th")}
      className="flex items-center gap-2 rounded-full text-sm font-bold text-white outline-none focus-visible:ring-2 focus-visible:ring-white/70"
    >
      <span className={isThai ? "opacity-50" : "opacity-100"}>EN</span>
      <span className="relative inline-flex h-7 w-[52px] items-center rounded-full bg-white p-0.5 shadow-inner">
        <span
          className={`h-6 w-6 rounded-full bg-krib-red shadow-md transition-transform duration-300 ease-out ${
            isThai ? "translate-x-[24px]" : "translate-x-0"
          }`}
        />
      </span>
      <span className={isThai ? "opacity-100" : "opacity-50"}>TH</span>
    </button>
  );
}
