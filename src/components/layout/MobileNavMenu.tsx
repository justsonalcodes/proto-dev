"use client";

import Link from "next/link";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { ChevronLeftIcon, MenuIcon } from "@/components/icons";
import { KribTagline } from "@/components/ui/KribTagline";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { useLanguage } from "@/i18n/LanguageProvider";

type NavLink = {
  href: string;
  label: string;
};

type MobileNavMenuProps = {
  open: boolean;
  onClose: () => void;
  roleLabel: string;
  links: NavLink[];
  cta: string;
};

export function MobileNavMenu({
  open,
  onClose,
  roleLabel,
  links,
  cta,
}: MobileNavMenuProps) {
  const { locale } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      id="mobile-nav"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      className="fixed inset-0 z-[60] flex min-h-dvh flex-col bg-white lg:hidden"
    >
      <div className="mx-auto flex min-h-0 w-full max-w-lg flex-1 flex-col">
        <div className="flex shrink-0 items-start justify-between px-5 pb-2 pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-6 sm:pb-2.5 sm:pt-5 md:px-8">
          <Link
            href="/"
            onClick={onClose}
            aria-label="krib home"
            className="min-w-0 flex flex-col gap-0.5 transition-opacity hover:opacity-90"
          >
            {locale === "th" ? (
              <img
                src="/images/Frame%201%20(3).svg"
                alt=""
                className="h-12 w-auto"
              />
            ) : (
              <KribTagline className="h-12 w-auto text-stone-900 sm:h-12 md:h-12" />
            )}
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-stone-300 bg-white text-stone-600 transition-colors hover:bg-stone-50 sm:h-9 sm:w-9"
            aria-label="Close navigation menu"
          >
            <MenuIcon open className="h-4 w-4" />
          </button>
        </div>

        <Link
          href="/"
          onClick={onClose}
          className="flex shrink-0 items-center justify-center mb-4 gap-1.5 px-5 pb-3 pt-3 transition-opacity hover:opacity-90 sm:px-6 sm:pt-4 md:px-8"
        >
          <ChevronLeftIcon className="h-[18px] w-[18px] shrink-0 text-krib-ink" />
          <span className="text-lg font-bold text-krib-ink sm:text-xl">
            {roleLabel}
          </span>
        </Link>

        <nav className="min-h-0  overflow-y-auto">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="block border-b border-neutral-400 px-5 py-4 text-center font-medium text-neutral-950 transition-colors hover:text-krib-red text-base "
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="shrink-0 px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-6 sm:px-6 sm:pt-7 md:px-8">
          <button
            type="button"
            onClick={onClose}
            className="btn-red w-full rounded-lg px-4 py-3.5 text-[15px] font-semibold tracking-wide"
          >
            {cta}
          </button>
          <div className="mt-6 flex justify-center sm:mt-7">
            <LanguageSwitch variant="menu" />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
