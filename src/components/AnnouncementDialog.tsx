"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import {
  getActiveAnnouncementDialog,
  resolveLocalized,
} from "@/config/announcementDialog";
import { useLanguage } from "@/i18n/LanguageProvider";

const DISMISS_KEY = "krib-announcement-dialog-dismissed";

/**
 * Tiny external store backing the dismissal flag, read via
 * `useSyncExternalStore` — the same hydration-safe pattern used in
 * LanguageProvider and AnnouncementBar. The dialog only ever mounts client-side
 * (it opens from a post-mount effect), so getServerSnapshot returning null
 * causes no hydration mismatch: the server renders nothing.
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

function persistDismissal(id: string) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(DISMISS_KEY, id);
  }
  emit();
}

const OPEN_DELAY_MS = 350;
const LEAVE_MS = 180;

/**
 * Popup announcement for the landing page: a themed modal with an image, a
 * title, and a description. Opens automatically shortly after first load, then
 * stays dismissed (per announcement `id`) until the content changes.
 */
export function AnnouncementDialog() {
  const { locale } = useLanguage();
  const announcement = getActiveAnnouncementDialog();
  const dismissedId = useSyncExternalStore(
    subscribe,
    readDismissedId,
    () => null,
  );

  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const headingId = useId();

  const shouldShow = Boolean(announcement) && dismissedId !== announcement?.id;

  // Open shortly after mount, but only client-side (no SSR markup).
  useEffect(() => {
    if (!shouldShow) return;
    const timer = window.setTimeout(() => setOpen(true), OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [shouldShow]);

  const handleClose = useCallback(() => {
    setLeaving(true);
    window.setTimeout(() => {
      setOpen(false);
      setLeaving(false);
      if (announcement) persistDismissal(announcement.id);
    }, LEAVE_MS);
  }, [announcement]);

  // Escape / Tab trap / scroll lock / focus management — only while open.
  useEffect(() => {
    if (!open) return;

    previouslyFocused.current =
      (document.activeElement as HTMLElement | null) ?? null;
    // Move focus into the dialog once it has painted.
    const raf = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused.current?.focus?.();
    };
  }, [open, handleClose]);

  if (!open || !announcement) return null;

  const title = resolveLocalized(announcement.title, locale);
  const description = resolveLocalized(announcement.description, locale);
  const dismissLabel = locale === "th" ? "รับทราบ" : "Got it";
  const closeLabel = locale === "th" ? "ปิดประกาศ" : "Close announcement";
  const cta = announcement.cta
    ? {
        label: resolveLocalized(announcement.cta.label, locale),
        href: announcement.cta.href,
      }
    : null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="presentation"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={handleClose}
        className={
          "absolute inset-0 bg-black/60 backdrop-blur-sm " +
          (leaving ? "dialog-backdrop-leave" : "dialog-backdrop")
        }
      />

      {/* Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        className={
          "relative z-10 w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl " +
          (leaving ? "dialog-leave" : "dialog-pop")
        }
      >
        {/* Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-krib-pink-soft">
          <Image
            src={announcement.image.src}
            alt={announcement.image.alt}
            fill
            sizes="(max-width: 640px) 90vw, 28rem"
            className="object-cover"
          />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />

          {/* Close */}
          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label={closeLabel}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-stone-700 shadow-md transition hover:bg-white hover:text-krib-red focus:outline-none focus-visible:ring-2 focus-visible:ring-krib-red"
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

        {/* Body */}
        <div className="px-6 pb-6 pt-5 text-center sm:px-8 sm:pb-8">
          <h2
            id={headingId}
            className="text-2xl font-bold tracking-tight text-krib-red"
          >
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-base leading-relaxed text-stone-600">
            {description}
          </p>

          {cta ? (
            <div className="mt-6 flex flex-col gap-2">
              <a
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-red inline-flex w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold"
              >
                {cta.label}
              </a>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-xl px-5 py-2 text-sm font-medium text-stone-500 transition hover:text-krib-red"
              >
                {dismissLabel}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleClose}
              className="btn-red mt-6 w-full rounded-xl px-5 py-3 text-sm font-semibold"
            >
              {dismissLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
