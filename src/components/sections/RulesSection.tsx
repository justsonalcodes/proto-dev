"use client";

import {
  EyeOffIcon,
  RulesAndFeesIcon,
  type EyeOffIconProps,
} from "@/components/icons";
import { PdfDownloadButton } from "@/components/ui/PdfDownloadButton";
import { useLanguage } from "@/i18n/LanguageProvider";

// Per-card icon for the info cards (first card only shows an icon).
const infoIcons: (((props: EyeOffIconProps) => React.JSX.Element) | null)[] = [
  EyeOffIcon,
  null,
];

export function RulesSection() {
  const { t } = useLanguage();
  return (
    <section id="rules" className="scroll-mt-24 bg-white py-20 px-12">
      <div className="mx-auto w-full max-w-8xl text-center">
        <h2 className="flex flex-wrap items-center justify-center gap-3 text-3xl font-semibold text-black md:text-5xl">
          <RulesAndFeesIcon className="h-8 w-8 shrink-0" />
          {t.rules.title}
        </h2>
        <p className="mt-3 text-neutral-600">{t.rules.subtitle}</p>

        <div className="mt-12 grid gap-6 text-left md:grid-cols-3">
          {t.rules.feeCards.map((card) => (
            <div key={card.title}>
              <div className="chip-pink flex items-center justify-center rounded-xl border border-krib-red p-6 text-center text-5xl font-semibold text-[#101828]">
                {"chip" in card && card.chip ? (
                  card.chip
                ) : (
                  <EyeOffIcon variant="large" className="h-12 w-12 shrink-0" />
                )}
              </div>
              <h4 className="mt-4 text-xl font-semibold text-neutral-950">{card.title}</h4>
              <p className="mt-2 text-sm text-[#4A5565]">{card.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 text-left md:grid-cols-2">
          {t.rules.infoCards.map((card, index) => {
            const Icon = infoIcons[index];
            return (
              <div key={card.title} className="flex flex-col gap-4 rounded-2xl bg-stone-100 p-5">
                <div className="flex items-center gap-2 text-base font-medium text-neutral-950">
                  {Icon ? <Icon className="h-5 w-5 shrink-0" /> : null}
                  {card.title}
                </div>
                <p className="text-sm text-neutral-600">{card.body}</p>
              </div>
            );
          })}
        </div>

        <PdfDownloadButton className="mt-10" size="sm">
          {t.rules.cta}
        </PdfDownloadButton>
      </div>
    </section>
  );
}
