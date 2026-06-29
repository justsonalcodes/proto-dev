"use client";

import { useEffect, useState } from "react";
import { ChevronLeftIcon, MenuIcon } from "@/components/icons";
import { MobileNavMenu } from "@/components/layout/MobileNavMenu";
import { KribLogo } from "@/components/ui/KribLogo";
import { KribTagline } from "@/components/ui/KribTagline";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { useLanguage } from "@/i18n/LanguageProvider";

const EXPAND_THRESHOLD = 500; // px the page must scroll before the bar expands

type NavbarVariant = "owner" | "helper";

type NavbarProps = {
  variant: NavbarVariant;
};

export function Navbar({ variant }: NavbarProps) {
  const { t } = useLanguage();
  const nav = variant === "owner" ? t.navOwner : t.navHelper;
  const [expanded, setExpanded] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  // Expand the floating pill into a full-width bar after the user scrolls down.
  useEffect(() => {
    const onScroll = () => setExpanded(window.scrollY > EXPAND_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="hidden lg:flex items-center py-1 px-3 max-w-8xl mx-auto justify-end">
        <LanguageSwitch />
      </div>
      <div
        className={`mx-auto transition-all duration-300 ${
          expanded ? "w-full max-w-none" : "mt-1 w-[94%] max-w-8xl"
        }`}
      >
        <div className="relative">
          {/* Bar */}
          <div
            className={`flex items-center justify-between gap-3 bg-transparent lg:bg-white px-8 py-3 lg:shadow-lg transition-all duration-300 lg:gap-4 lg:px-5 ${
              expanded ? "rounded-none" : "rounded-[8px]"
            }`}
          >
            <div className="flex items-center justify-between gap-16">
              {/* Brand */}
              <div className="flex shrink-0 items-center gap-2">
                <img
                  src="/images/Frame%2090%20(2).svg"
                  alt="krib"
                  className="h-14 w-auto lg:hidden"
                />
                <div className="hidden shrink-0 items-center gap-2 lg:flex">
                  <KribLogo inverted className="h-8 w-auto lg:text-stone-900" />
                  <KribTagline inverted className="h-10 w-auto lg:text-stone-900" />
                </div>
              </div>

              {/* Mode tab + section links (desktop only) */}
              <nav className="hidden min-w-0 flex-col items-start gap-1.5 lg:flex">
                <span className="flex items-center gap-1 whitespace-nowrap text-2xl font-semibold text-neutral-950">
                  <ChevronLeftIcon className="h-4 w-4 shrink-0" />
                  {nav.roleLabel}
                </span>
                <div className="flex flex-nowrap gap-3 items-center ml-6 text-base font-medium text-neutral-950">
                  {nav.links.map((link, index) => (
                    <span key={link.href} className="flex items-center">
                      {index > 0 && (
                        <span
                          aria-hidden="true"
                          className="px-2 text-neutral-400"
                        >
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
            </div>
            {/* Actions */}
            <div className="flex shrink-0 items-center justify-end gap-2 lg:gap-3">
              <button
                type="button"
                className="btn-red hidden whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold lg:inline-flex lg:px-4"
              >
                {nav.cta}
              </button>

              {/* Mobile nav toggle */}
              <button
                type="button"
                onClick={() => setNavOpen((open) => !open)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 text-stone-700 bg-white lg:bg-transparent transition-colors hover:bg-stone-50 lg:hidden"
                aria-label="Toggle navigation menu"
                aria-expanded={navOpen}
                aria-controls="mobile-nav"
              >
                <MenuIcon open={navOpen} className="h-5 w-5" />
              </button>
            </div>
          </div>

          <MobileNavMenu
            open={navOpen}
            onClose={() => setNavOpen(false)}
            roleLabel={nav.roleLabel}
            links={nav.links}
            cta={nav.cta}
          />
        </div>
      </div>
    </header>
  );
}
