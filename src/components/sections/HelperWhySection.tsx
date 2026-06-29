/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";

import { KribLogo } from "@/components/ui/KribLogo";
import { ChevronDownIcon, ScoreBadge8PercentIcon, ScoreBadgeA9Icon, ScoreBadgeE9Icon } from "@/components/icons";
import { useLanguage } from "@/i18n/LanguageProvider";

const cardImages = [
  "/images/helper-why/visible-work-profile.svg",
  "/images/helper-why/better-jobs.svg",
  "/images/helper-why/get-paid-safely.svg",
];

export function HelperWhySection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="why" className="scroll-mt-24 bg-neutral-100 py-10 sm:py-16 px-5 sm:px-12">
      <div className="mx-auto w-full max-w-8xl">
        <h2 className="flex flex-wrap items-center gap-3 text-3xl font-semibold text-[var(--color-neutral-950)] md:text-5xl">
          <KribLogo className="h-11 w-auto" /> {t.whyHelper.title}
        </h2>

        {/* Desktop: cards */}
        <div className="mt-[48px] hidden gap-[72px] md:grid md:grid-cols-3">
          {t.whyHelper.cards.map((card, index) => (
            <div
              key={card.title}
              className="flex flex-col gap-3 rounded-2xl bg-stone-100"
            >
              <span className="whitespace-nowrap font-semibold text-neutral-950 text-xl">
                {card.title}
              </span>
              <p className="text-base text-neutral-600">{card.body}</p>
              <div className="flex mt-4 justify-center">
                <img
                  src={cardImages[index]}
                  alt={card.title}
                  className="h-[120px] w-auto max-w-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: dropdowns */}
        <div className="mt-[48px] flex flex-col gap-3 md:hidden">
          {t.whyHelper.cards.map((card, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={card.title} className="rounded-2xl bg-stone-100">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-2 pr-4 py-2 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base inline-flex items-center gap-2 font-medium text-neutral-950">
                    {card.title}
                  </span>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 text-neutral-950 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div className="flex flex-col gap-3 pr-4 pb-4">
                    <p className="mt-2 text-xs font-normal text-neutral-600">
                      {card.title == t.whyHelper.cards[0].title && (
                        <span className="flex gap-2">
                          <ScoreBadgeA9Icon className="h-10 w-7 shrink-0" />
                          <ScoreBadge8PercentIcon className="h-10 w-7 shrink-0" />
                          <ScoreBadgeE9Icon className="h-10 w-7 shrink-0" />
                        </span>
                      )}
                      {card.body}
                    </p>
                    <div className="flex mt-4 justify-center">
                      <img
                        src={cardImages[index]}
                        alt={card.title}
                        className="h-[90px] lg:h-[120px] w-auto max-w-full object-contain"
                      />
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
