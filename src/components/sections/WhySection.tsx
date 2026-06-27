"use client";

import type { ComponentType } from "react";

import { KribLogo } from "@/components/ui/KribLogo";
import { FairProtectionIcon, RealWorkScoreIcon, SecurePaymentIcon } from "@/components/icons";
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
  return (
    <section id="why" className="scroll-mt-24 bg-neutral-100 py-16 px-12 ">
      <div className="mx-auto w-full max-w-8xl ">
        <h2 className="flex flex-wrap items-center gap-3 text-3xl font-semibold text-[var(--color-neutral-950)] md:text-5xl">
          <KribLogo className="h-11 w-auto" /> {t.why.title}
        </h2>
        <div className="mt-[48px] grid gap-[72px] md:grid-cols-3">
          {t.why.cards.map((card, index) => {
            const Icon = cardIcons[index];
            return (
              <div key={card.title} className="flex flex-col gap-3 rounded-2xl bg-stone-100">
                <h3 className=" text-xl inline-flex items-center gap-2 font-semibold text-neutral-950">{card.title} {card.title == t.why.cards[0].title && (
                  <div className="flex gap-2">
                  <ScoreBadgeA9Icon className="h-10 w-7 shrink-0" />
                  <ScoreBadge8PercentIcon className="h-10 w-7 shrink-0" />
                  <ScoreBadgeE9Icon className="h-10 w-7 shrink-0" />
                  </div>
                )} </h3>
                <p className="mt-2 text-base text-neutral-600">{card.body}</p>
                <div className="flex mt-4 justify-center text-stone-900">
                  <Icon className="h-[108px] w-[108px] shrink-0" />
                </div>
              </div>
            );
          })}
        </div>
      </div>  
    </section>
  );
}
