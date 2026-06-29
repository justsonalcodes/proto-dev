"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

type LanguageSwitchProps = {
  /** Hero bar (white labels) or mobile menu (dark labels). */
  variant?: "hero" | "menu";
};

/**
 * Switch-style language toggle (EN ⇄ TH) for the hero top bar. Drives the shared
 * locale store, so every locale-aware component on the page updates in lockstep.
 */
export function LanguageSwitch({ variant = "hero" }: LanguageSwitchProps) {
  const { locale, setLocale } = useLanguage();
  const isThai = locale === "th";
  const isMenu = variant === "menu";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isThai}
      aria-label="Toggle language between English and Thai"
      onClick={() => setLocale(isThai ? "en" : "th")}
      className={`flex items-center outline-none focus-visible:ring-2 ${
        isMenu
          ? "gap-3 focus-visible:ring-krib-red/40"
          : "w-[185px] gap-5 focus-visible:ring-white/70"
      }`}
    >
      <span
        className={`origin-center tracking-wider transition-all duration-250 ease-in-out ${
          isMenu ? "text-sm" : "text-[22px]"
        } ${
          isThai
            ? isMenu
              ? "font-medium text-krib-muted"
              : "scale-90 font-normal text-white/35"
            : isMenu
              ? "font-semibold text-krib-ink"
              : "scale-110 font-semibold text-white"
        }`}
      >
        EN
      </span>

      {isMenu ? (
        <span
          aria-hidden
          className="relative inline-flex h-[26px] w-12 shrink-0 items-center rounded-full bg-krib-red"
        >
          <span
            className={`absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-white transition-[left] duration-250 ease-in-out ${
              isThai ? "left-[calc(100%-1.375rem)]" : "left-0.5"
            }`}
          />
        </span>
      ) : (
        <span
          aria-hidden
          className="relative inline-flex h-10 w-20 shrink-0 items-center rounded-full border-2 border-[#1a1a1a] bg-white"
        >
          <span
            className={`absolute top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-krib-red transition-[left] duration-250 ease-in-out scale-90 ${
              isThai ? "left-10" : "left-1"
            }`}
          >
            <span className="h-[26px] w-[26px] rounded-full bg-krib-red border-[3.5px] border-white" />
          </span>
        </span>
      )}

      <span
        className={`origin-center tracking-wider transition-all duration-250 ease-in-out ${
          isMenu ? "text-sm" : "text-[22px]"
        } ${
          isThai
            ? isMenu
              ? "font-semibold text-krib-ink"
              : "scale-110 font-semibold text-white"
            : isMenu
              ? "font-medium text-krib-muted"
              : "scale-90 font-normal text-white/35"
        }`}
      >
        TH
      </span>
    </button>
  );
}
