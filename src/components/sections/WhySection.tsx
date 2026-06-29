"use client";

import { useState, type ComponentType } from "react";

import { KribLogo } from "@/components/ui/KribLogo";
import {
  ChevronDownIcon,
  FairProtectionIcon,
  RealWorkScoreIcon,
  SecurePaymentIcon,
} from "@/components/icons";
import type { IconProps } from "@/components/icons/types";
import { useLanguage } from "@/i18n/LanguageProvider";
import {
  ScoreBadgeA9Icon,
  ScoreBadge8PercentIcon,
  ScoreBadgeE9Icon,
} from "@/components/icons";

const cardIcons: ComponentType<IconProps>[] = [
  RealWorkScoreIcon,
  SecurePaymentIcon,
  FairProtectionIcon,
];

export function WhySection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="why" className="scroll-mt-24 bg-neutral-100 py-16 px-5 sm:px-12">
      <div className="mx-auto w-full max-w-8xl">
        <h2 className="flex flex-wrap items-center gap-3 text-3xl font-semibold text-[var(--color-neutral-950)] md:text-5xl">
          <KribLogo className="h-11 w-auto" /> {t.why.title}
        </h2>

        {/* Desktop: cards */}
        <div className="mt-[48px] hidden gap-[72px] md:grid md:grid-cols-3">
          {t.why.cards.map((card, index) => {
            const Icon = cardIcons[index];
            return (
              <div
                key={card.title}
                className="flex flex-col gap-3 rounded-2xl bg-stone-100"
              >
                <div className="flex items-center gap-x-2  ">
                  <span className="whitespace-nowrap font-semibold text-neutral-950 text-xl">
                    {card.title}
                  </span>
                  {card.title == t.why.cards[0].title && (
                    <span className="flex xs:hidden gap-1 ">
                      <ScoreBadgeA9Icon className="lg:h-10 h-6 lg:w-7 w-5 shrink-0" />
                      <ScoreBadge8PercentIcon className="lg:h-10 h-6 lg:w-7 w-5 shrink-0" />
                      <ScoreBadgeE9Icon className="lg:h-10 h-6 lg:w-7 w-5 shrink-0" />
                    </span>
                  )}{" "}
                </div>
                <p className=" text-base text-neutral-600">{card.body}</p>
                <div className="flex mt-4 justify-center text-stone-900">
                  <Icon className="h-[108px] w-[108px] shrink-0" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile: dropdowns */}
        <div className="mt-[48px] flex flex-col gap-3 md:hidden">
          {t.why.cards.map((card, index) => {
            const Icon = cardIcons[index];
            const isOpen = openIndex === index;
            return (
              <div key={card.title} className="rounded-2xl bg-stone-100">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-2 pr-4 py-2 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium inline-flex items-center gap-2 text-neutral-950">
                    {card.title}
                  </span>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 text-neutral-950 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div className="flex flex-col gap-3 pr-4 pb-4">
                    <p className="mt-2 text-xs font-normal text-neutral-600">
                      {card.title == t.why.cards[0].title && (
                        <span className="flex gap-2">
                          <ScoreBadgeA9Icon className="h-10 w-7 shrink-0" />
                          <ScoreBadge8PercentIcon className="h-10 w-7 shrink-0" />
                          <ScoreBadgeE9Icon className="h-10 w-7 shrink-0" />
                        </span>
                      )}
                      {card.body}
                    </p>
                    <div className="flex mt-4 justify-center text-stone-900">
                      <Icon className="h-[90px] lg:h-[120px] w-[90px] lg:w-[120px] shrink-0" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
