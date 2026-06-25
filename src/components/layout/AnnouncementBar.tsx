"use client";

import { useSyncExternalStore } from "react";
import {
  getActiveAnnouncement,
  resolveAnnouncementMessage,
  type AnnouncementVariant,
} from "@/config/announcement";
import { useLanguage } from "@/i18n/LanguageProvider";

const DISMISS_KEY = "krib-announcement-dismissed";

/**
 * Tiny external store backing the dismissal flag, read via
 * `useSyncExternalStore` — the same hydration-safe pattern used in
 * LanguageProvider. getServerSnapshot returns null so the banner renders on
 * the server and during the first client paint (it appears "as soon as someone
 * visits"), then re-renders hidden after hydration for visitors who already
 * dismissed this announcement id. No hydration mismatch.
 */
const listeners = new Set<() => void>();

function readDismissedId(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(DISMISS_KEY);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function emit() {
  listeners.forEach((listener) => listener());
}

function dismissAnnouncement(id: string) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(DISMISS_KEY, id);
  }
  emit();
}

const variantStyles: Record<AnnouncementVariant, string> = {
  info: "bg-krib-red text-white",
  success: "bg-emerald-600 text-white",
  warning: "bg-amber-400 text-amber-950",
  promo: "bg-krib-pink-soft text-krib-red",
};

export function AnnouncementBar() {
  const { locale } = useLanguage();
  const dismissedId = useSyncExternalStore(subscribe, readDismissedId, () => null);

  const announcement = getActiveAnnouncement();
  if (!announcement || dismissedId === announcement.id) return null;

  const variant = announcement.variant ?? "info";
  const message = resolveAnnouncementMessage(announcement.message, locale);
  const link = announcement.link;

  return (
    <div className={`w-full ${variantStyles[variant]}`}>
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm sm:px-6">
        {/* Message (with optional marker) — left aligned, fills the width */}
        <div className="flex min-w-0 items-center gap-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="hidden h-4 w-4 shrink-0 sm:block"
          >
            <path d="m3 11 18-5v12L3 14v-3z" />
            <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
          </svg>
          <p className="min-w-0 font-medium">
            {message}
            {link && (
              <a
                href={link.href}
                className="ml-2 whitespace-nowrap underline underline-offset-2 hover:no-underline"
              >
                {link.label}
              </a>
            )}
          </p>
        </div>

        {/* Close — pinned to the far edge */}
        <button
          type="button"
          onClick={() => dismissAnnouncement(announcement.id)}
          aria-label="Dismiss announcement"
          className="shrink-0 rounded p-1 opacity-80 transition-opacity hover:opacity-100"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-4 w-4"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
