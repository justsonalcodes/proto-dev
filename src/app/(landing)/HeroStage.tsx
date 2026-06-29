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
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-stone-900 text-white lg:min-h-[max(100svh,1000px)]"
      overlay={
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-1 h-[55%] bg-linear-to-t from-black via-black/65 to-transparent"
        />
      }
      dotsRight={
        <div className="flex w-full flex-col gap-4 items-end">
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
            <AppStoreButtons size="small" />
          </div>
        </div>
      }
      dotsLeft={
        <div className="flex w-full flex-col gap-4 items-start">
          <OwnerSeeksWorkersButton
            title={content.ownerButton.title}
            subtitle={content.ownerButton.subtitle}
            ariaLabel={content.ownerButton.ariaLabel}
            href="/owner"
          />
          <div className="hidden  lg:block">
            <AppStoreButtons size="small" />
          </div>
        </div>
      }
    >
      {/* Spacer fills space above pitch; carousel footer height is excluded via Carousel layout */}
      <div className="min-h-0 flex-1" aria-hidden="true" />

      {/* ── Pitch / copy (from screen top; sits under top bar) ───────── */}
      <div className="lg:absolute inset-x-0 lg:top-0 z-10 px-5 lg:px-20 ">
        <div className="max-w-3xs lg:max-w-lg  lg:bg-[#00000066] pt-3 lg:pt-[96px] p-0 pb-4  lg:px-9 lg:pb-6 rounded-bl-3xl rounded-br-3xl">
          {/* remove it when small screen */}
          <div className="hidden lg:block">
            <Image
              src={content.wordmarkSrc}
              alt={content.wordmarkAlt}
              width={317}
              height={147}
              priority
              className="h-auto w-full max-w-[280px] sm:max-w-[317px]"
            />
          </div>
          <p className="mt-6 max-w-sm text-base lg:text-2xl font-medium lg:font-normal leading-relaxed text-white/90">
            {content.description1}
          </p>
          <p className="lg:mt-7 text-base lg:text-lg font-extrabold text-amber-400 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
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
    </Carousel>
  );
}
