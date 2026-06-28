import type { Locale } from "@/i18n/dictionaries";

/**
 * Admin-set popup announcement shown over the landing page.
 *
 * ───────────────────────────────────────────────────────────────────────────
 *  ADMIN: edit the `announcementDialog` object below to change the popup
 *  visitors see when they first land on the page. You do not need to touch
 *  any other file.
 *
 *  • `enabled: false` → hides the popup for everyone.
 *  • `id`            → BUMP THIS whenever the content changes. Visitors who
 *                      closed the old popup will see the new one again.
 *  • `image`         → put the artwork in /public/images and point `src` at it.
 *  • `title`/`description` → bilingual copy ({ en, th }); required.
 *  • `cta`           → optional call-to-action button (label + URL). Omit for
 *                      a plain "Got it" dismiss button instead.
 *  ───────────────────────────────────────────────────────────────────────────
 *
 *  This is intentionally separate from `announcement.ts` (the top banner) so
 *  the banner and the popup can carry different messages and be turned on/off
 *  independently.
 */

export type AnnouncementDialog = {
  /** Master switch — false hides the popup site-wide. */
  enabled: boolean;
  /**
   * Bump whenever the content changes. Stored as the "dismissed" key in a
   * visitor's browser, so a new id re-shows the popup to people who closed it.
   */
  id: string;
  /** Hero artwork shown at the top of the popup. */
  image: { src: string; alt: string };
  /** Headline, bilingual. */
  title: { en: string; th: string };
  /** Body copy, bilingual. */
  description: { en: string; th: string };
  /** Optional call-to-action button. Omit for a plain dismiss button. */
  cta?: { label: { en: string; th: string }; href: string };
};

export const announcementDialog: AnnouncementDialog = {
  enabled: true,
  id: "2026-06-launch-dialog",
  image: {
    src: "/images/hero-bakery-collaboration.png",
    alt: "A krib Helper and owner working together",
  },
  title: {
    en: "krib is now live 🎉",
    th: "krib เปิดให้บริการแล้ว 🎉",
  },
  description: {
    en: "Download the app and hire trusted Helpers with visible skills, clear job terms, and a real work guarantee.",
    th: "ดาวน์โหลดแอปและจ้างผู้ช่วยงานที่ไว้วางใจได้ พร้อมทักษะที่มองเห็น เงื่อนไขงานที่ชัดเจน และการรับประกันงานจริง",
  },
  cta: {
    label: { en: "Get the app", th: "ดาวน์โหลดแอป" },
    href: "https://krib.app", // ← replace with your App Store / Play Store URL
  },
};

/**
 * Single source of truth the UI reads. Returns null when the popup is off.
 *
 * This is the ONLY seam between the popup and where the data comes from. To
 * drive it from elsewhere later (env vars, a /api endpoint, a CMS), change
 * ONLY this function — no other file needs to know.
 */
export function getActiveAnnouncementDialog(): AnnouncementDialog | null {
  return announcementDialog.enabled ? announcementDialog : null;
}

/** Resolve a bilingual value ({ en, th }) for the active locale. */
export function resolveLocalized(
  value: { en: string; th: string },
  locale: Locale,
): string {
  return value[locale] ?? value.en;
}
