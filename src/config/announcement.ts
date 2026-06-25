import type { Locale } from "@/i18n/dictionaries";

/**
 * Admin-set site-wide announcement.
 *
 * ───────────────────────────────────────────────────────────────────────────
 *  ADMIN: edit the `announcement` object below to change the banner visitors
 *  see at the top of the landing page. You do not need to touch any other file.
 *
 *  • `enabled: false`  → hides the banner for everyone.
 *  • `message`         → a plain string (shown for every language) OR
 *                        `{ en: "...", th: "..." }` for bilingual copy.
 *  • `id`              → BUMP THIS whenever you change the message. Visitors
 *                        who closed the old banner will see the new one again.
 *  • `variant`         → color theme: "info" | "success" | "warning" | "promo".
 *  • `link`            → optional call-to-action button (label + URL).
 * ───────────────────────────────────────────────────────────────────────────
 */

export type AnnouncementVariant = "info" | "success" | "warning" | "promo";

export type Announcement = {
  /** Master switch — false hides the banner site-wide. */
  enabled: boolean;
  /**
   * Bump whenever the message changes. Stored as the "dismissed" key in a
   * visitor's browser, so a new id re-shows the banner to people who closed it.
   */
  id: string;
  /** Plain string (all languages) or a per-locale map. */
  message: string | { en: string; th: string };
  /** Color theme. Defaults to "info" when omitted. */
  variant?: AnnouncementVariant;
  /** Optional call-to-action link rendered after the message. */
  link?: { label: string; href: string };
};

export const announcement: Announcement = {
  enabled: true,
  id: "2026-06-launch",
  variant: "info",
  message: {
    en: "krib is now live — download the app and hire trusted Helpers today.",
    th: "krib เปิดให้บริการแล้ว — ดาวน์โหลดแอปและจ้างผู้ช่วยงานที่ไว้วางใจได้วันนี้",
  },
};

/**
 * Single source of truth the UI reads. Returns null when the banner is off.
 *
 * This is the ONLY seam between the banner and where the data comes from.
 * To drive it from somewhere else later (env vars, a /api endpoint, a CMS),
 * change ONLY this function — no other file needs to know.
 */
export function getActiveAnnouncement(): Announcement | null {
  return announcement.enabled ? announcement : null;
}

/** Resolve a message (string | per-locale map) for the active locale. */
export function resolveAnnouncementMessage(
  message: Announcement["message"],
  locale: Locale,
): string {
  if (typeof message === "string") return message;
  return message[locale] ?? message.en;
}
