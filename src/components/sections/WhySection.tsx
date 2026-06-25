"use client";

import type { ComponentType } from "react";

import { KribLogo } from "@/components/ui/KribLogo";
import { FairProtectionIcon, RealWorkScoreIcon, SecurePaymentIcon } from "@/components/icons";
import type { IconProps } from "@/components/icons/types";
import { useLanguage } from "@/i18n/LanguageProvider";

const cardIcons: ComponentType<IconProps>[] = [
  RealWorkScoreIcon,
  SecurePaymentIcon,
  FairProtectionIcon,
];

export function WhySection() {
  const { t } = useLanguage();
  return (
    <section id="why" className="scroll-mt-24 bg-white py-16">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <h2 className="flex flex-wrap items-center justify-center gap-3 text-3xl font-semibold text-[var(--color-neutral-950)] md:text-5xl">
          <KribLogo className="h-11 w-auto" /> {t.why.title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-neutral-600">{t.why.subtitle}</p>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {t.why.cards.map((card, index) => {
            const Icon = cardIcons[index];
            return (
              <div key={card.title}>
                <div className="flex justify-center text-stone-900">
                  <Icon className="h-16 w-16 shrink-0" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-neutral-950">{card.title}</h3>
                <p className="mt-2 text-base text-neutral-600">{card.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
