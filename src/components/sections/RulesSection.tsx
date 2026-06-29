"use client";

import { useState } from "react";

import { AppStoreButtons } from "@/components/AppStoreButtons";
import { ChevronDownIcon, EyeOffIcon, RulesAndFeesIcon } from "@/components/icons";
import { useLanguage } from "@/i18n/LanguageProvider";
import { PdfTextLink } from "../ui/PdfTextLink";

export function RulesSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const renderCardVisual = (card: { chip?: string }) =>
    "chip" in card && card.chip ? (
      card.chip
    ) : (
      <EyeOffIcon size="xl" className="shrink-0" />
    );

  return (
    <section id="rules" className="scroll-mt-24 bg-neutral-50 py-16 px-5 sm:px-12">
      <div className="mx-auto w-full max-w-8xl text-center">
        <h2 className="flex flex-wrap items-center justify-start gap-3 text-3xl font-semibold text-black md:text-5xl">
          <RulesAndFeesIcon className="h-12 w-12 shrink-0" />
          {t.rules.title}
        </h2>
        <p className="mt-3 text-left text-neutral-600">{t.rules.subtitle}</p>

        {/* Desktop: cards */}
        <div className="mt-12 hidden gap-6 text-left md:grid md:grid-cols-3">
          {t.rules.feeCards.map((card) => (
            <div
              key={card.title}
              className="flex h-full flex-col gap-4"
            >
              <div className="flex flex-col gap-2">

              <h4 className="text-2xl font-semibold text-neutral-950">
                {card.title}
              </h4>
              <p className="text-base font-normal text-[#4A5565]">{card.body}</p>
              </div>
              <div className=" flex  w-full items-center justify-center rounded-xl text-center text-[64px] font-semibold text-[#101828]">
                {renderCardVisual(card)}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: dropdowns */}
        <div className="mt-12 flex flex-col gap-3 text-left md:hidden">
          {t.rules.feeCards.map((card, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={card.title} className="rounded-2xl bg-white">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-2 pr-4 py-2 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium text-neutral-950">
                    {card.title}
                  </span>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 text-neutral-950 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div className="flex flex-col gap-4 pr-4 pb-4">
                    <p className="text-xs font-normal text-[#4A5565]">{card.body}</p>
                    <div className="flex w-full items-center justify-center rounded-xl text-center text-5xl font-semibold text-[#101828]">
                      {renderCardVisual(card)}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 text-left md:grid-cols-3">
          <div className="flex flex-col gap-1 border-t border-neutral-400 pt-10">
            <h4 className="text-[20px] font-semibold text-neutral-950">
              {t.rules.infoCards[0].title}
            </h4>
            <p className="text-base text-neutral-600">{t.rules.infoCards[0].body} <br />
              <PdfTextLink pdfTitle={t.rules.infoCards[0].title} pdfLines={[t.rules.infoCards[0].body]} mobileIcon={false}>
                {t.rules.detailsCta} da
              </PdfTextLink>
            </p>
            <EyeOffIcon size="xl" className="mt-16 shrink-0" />

          </div>

          <div aria-hidden="true" className="hidden md:block" />

          <div className="flex flex-col gap-12 self-end">
            <p className="text-[30px] font-semibold text-krib-red">
              {t.rules.getAppTitle}
            </p>
            <AppStoreButtons
              responsiveMobile
              className=" justify-center flex-row gap-3"
            />
          </div>
        </div>

        {/* <PdfDownloadButton className="mt-10" size="sm">
          {t.rules.cta}
        </PdfDownloadButton> */}
      </div>
    </section>
  );
}
