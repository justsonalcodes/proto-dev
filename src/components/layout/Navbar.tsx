"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, MenuIcon } from "@/components/icons";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { KribLogo } from "@/components/ui/KribLogo";
import { KribTagline } from "@/components/ui/KribTagline";
import { useLanguage } from "@/i18n/LanguageProvider";
import { dictionaries, localeLabels, type Locale } from "@/i18n/dictionaries";

const EXPAND_THRESHOLD = 500; // px the page must scroll before the bar expands

const languages = Object.values(localeLabels) as {
  code: Locale;
  label: string;
  flag: string;
}[];

export function Navbar() {
  const { t, locale, setLocale } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // Expand the floating pill into a full-width bar after the user scrolls down.
  useEffect(() => {
    const onScroll = () => setExpanded(window.scrollY > EXPAND_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close any open menu (language or mobile nav) when clicking outside of it.
  useEffect(() => {
    if (!menuOpen && !navOpen) return;
    const onMouseDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (menuOpen && menuRef.current && !menuRef.current.contains(target)) {
        setMenuOpen(false);
      }
      if (navOpen && navRef.current && !navRef.current.contains(target)) {
        setNavOpen(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [menuOpen, navOpen]);

  const current = dictionaries[locale] ? localeLabels[locale] : localeLabels.en;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <AnnouncementBar />
      <div
        className={`mx-auto transition-all duration-300 ${
          expanded ? "w-full max-w-none" : "mt-4 w-[94%] max-w-8xl"
        }`}
      >
        <div ref={navRef} className="relative">
          {/* Bar */}
          <div
            className={`grid grid-cols-[auto_1fr_auto] items-center gap-3 bg-white px-4 py-3 shadow-lg transition-all duration-300 lg:gap-4 lg:px-5 ${
              expanded ? "rounded-none" : "rounded-2xl"
            }`}
          >
            {/* Brand */}
            <div className="flex shrink-0 items-center gap-2 lg:mr-6">
              <KribLogo />
              <KribTagline className="hidden h-8 w-auto sm:block" />
            </div>

            {/* Mode tab + section links (desktop only) */}
            <nav className="hidden min-w-0 flex-col items-start gap-1.5 lg:flex">
              <span className="flex items-center gap-1 whitespace-nowrap text-base font-semibold text-stone-900">
                <ChevronLeftIcon className="h-4 w-4 shrink-0" />
                {t.nav.hireAsOwner}
              </span>
              <div className="flex flex-nowrap items-center text-sm font-normal text-stone-700">
                {t.nav.links.map((link, index) => (
                  <span key={link.href} className="flex items-center">
                    {index > 0 && (
                      <span aria-hidden="true" className="px-2 text-stone-300">
                        |
                      </span>
                    )}
                    <a
                      href={link.href}
                      className="whitespace-nowrap transition-colors hover:text-krib-red"
                    >
                      {link.label}
                    </a>
                  </span>
                ))}
              </div>
            </nav>

            {/* Actions */}
            <div className="flex shrink-0 items-center justify-end gap-2 lg:gap-3">
              <button
                type="button"
                className="btn-red hidden whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold lg:inline-flex lg:px-4"
              >
                {t.nav.findHelper}
              </button>

              {/* Language selector (EN / TH) */}
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen((open) => !open);
                    setNavOpen(false);
                  }}
                  className="flex items-center gap-1 whitespace-nowrap rounded-lg border border-stone-200 px-2 py-1.5 text-sm text-stone-600 transition-colors hover:bg-stone-50"
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                >
                  <span aria-hidden="true">{current.flag}</span>
                  <span>{current.label}</span>
                  <span aria-hidden="true">▾</span>
                </button>
                {menuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-full mt-2 w-32 overflow-hidden rounded-lg border border-stone-200 bg-white py-1 shadow-lg"
                  >
                    {languages.map((language) => (
                      <button
                        key={language.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={locale === language.code}
                        onClick={() => {
                          setLocale(language.code);
                          setMenuOpen(false);
                        }}
                        className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition-colors ${
                          locale === language.code
                            ? "bg-krib-pink-soft font-semibold text-krib-red"
                            : "text-stone-700 hover:bg-stone-50"
                        }`}
                      >
                        <span aria-hidden="true">{language.flag}</span>
                        {language.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile nav toggle */}
              <button
                type="button"
                onClick={() => {
                  setNavOpen((open) => !open);
                  setMenuOpen(false);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 text-stone-700 transition-colors hover:bg-stone-50 lg:hidden"
                aria-label="Toggle navigation menu"
                aria-expanded={navOpen}
                aria-controls="mobile-nav"
              >
                <MenuIcon open={navOpen} className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Mobile nav panel */}
          {navOpen && (
            <div
              id="mobile-nav"
              className="absolute inset-x-0 top-[calc(100%+0.5rem)] rounded-2xl border border-stone-200 bg-white p-4 shadow-lg lg:hidden"
            >
              <span className="flex items-center gap-1 whitespace-nowrap text-base font-semibold text-stone-900">
                <ChevronLeftIcon className="h-4 w-4 shrink-0" />
                {t.nav.hireAsOwner}
              </span>
              <nav className="mt-2 flex flex-col border-t border-stone-100 pt-2">
                {t.nav.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setNavOpen(false)}
                    className="rounded-lg px-2 py-3 text-base text-stone-700 transition-colors hover:bg-stone-50 hover:text-krib-red"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <button
                type="button"
                onClick={() => setNavOpen(false)}
                className="btn-red mt-3 w-full whitespace-nowrap rounded-lg px-4 py-3 text-sm font-semibold"
              >
                {t.nav.findHelper}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
