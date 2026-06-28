"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Carousel } from "@/components/ui/Carousel";
import { heroContent } from "./heroContent";
import { LanguageSwitch } from "../../components/ui/LanguageSwitch";
import { AppStoreButtons } from "../../components/AppStoreButtons";
import { LineIcon } from "../../components/icons";
import { HelperGetsJobsButton } from "../../components/ui/HelperGetsJobsButton";
import { OwnerSeeksWorkersButton } from "../../components/ui/OwnerSeeksWorkersButton";

/**
 * Mockup hero: a crossfading background carousel that reflects the active slide
 * in the calendar stat badge, with a left-aligned pitch, an EN/TH language
 * switch, and dual Helper / Owner download cards.
 */
export function HeroStage() {
  const { locale } = useLanguage();
  const content = heroContent[locale];

  return (
    <Carousel
      slides={content.slides}
      className="relative isolate flex min-h-[max(100svh,1000px)] flex-col overflow-hidden bg-stone-900 text-white"
      dotsLeft={
        <div className="flex w-full flex-col items-stretch gap-4 lg:items-start">
          <HelperGetsJobsButton
            title={content.helperButton.title}
            subtitle={content.helperButton.subtitle}
            ariaLabel={content.helperButton.ariaLabel}
            href="/helper"
          />
          {/* Below desktop the hero stacks vertically, so the download buttons
              are shown only once (under the Owner card) to avoid a duplicated
              row. Both sides show again at lg+. */}
          <div className="hidden w-full lg:block">
            <AppStoreButtons className="gap-6" />
          </div>
        </div>
      }
      dotsRight={
        <div className="flex w-full flex-col items-stretch gap-4 lg:items-end">
          <OwnerSeeksWorkersButton
            title={content.ownerButton.title}
            subtitle={content.ownerButton.subtitle}
            ariaLabel={content.ownerButton.ariaLabel}
            href="/owner"
          />
          <AppStoreButtons className="gap-6" />
        </div>
      }
    >
      {/* ── Bottom fade for CTA legibility ─────────────────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[55%] bg-gradient-to-t from-black via-black/65 to-transparent"
      />

      {/* ── Pitch / copy (from screen top; sits under top bar) ───────── */}
      <div className="absolute inset-x-0 top-0 z-10 px-5 sm:px-20 ">
        <div className="max-w-md lg:max-w-lg bg-[#00000066] pt-[96px] px-6 pb-6 sm:px-9 sm:pb-6 rounded-bl-3xl rounded-br-3xl">
          <Image
            src={content.wordmarkSrc}
            alt={content.wordmarkAlt}
            width={317}
            height={147}
            priority
            className="h-auto w-full max-w-[280px] sm:max-w-[317px]"
          />
          <p className="mt-6 max-w-sm text-2xl leading-relaxed text-white/90">
            {content.description1}
          </p>
          <p className="mt-7 text-lg font-extrabold text-amber-400 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
            {content.guaranteeLine}
          </p>
        </div>
      </div>

      {/* ── Top bar: LINE contact + language switch ────────────────────── */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-end gap-3 px-5 pt-5 sm:px-8 sm:pt-6">
        <a
          href="https://line.me"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact krib on LINE"
          className="pointer-events-auto block shadow-lg transition-transform hover:scale-105"
        >
          <LineIcon className="h-10 w-10" />
        </a>
        <div className="pointer-events-auto">
          <LanguageSwitch />
        </div>
      </div>

      {/* Spacer keeps carousel controls pinned to the bottom */}
      <div className="flex-1" aria-hidden="true" />
    </Carousel>
  );
}
