/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";

import { WorkRulesIcon, ChevronDownIcon } from "@/components/icons";
import { useLanguage } from "@/i18n/LanguageProvider";
import { PdfTextLink } from "../ui/PdfTextLink";
import { AppStoreButtons } from "../AppStoreButtons";

const stepImages = [
  "/images/helper-rules/Frame%20(15).svg",
  "/images/helper-rules/Frame%20(11).svg",
  "/images/helper-rules/Frame%20(14).svg",
  "/images/helper-rules/Frame%20(12).svg",
  "/images/helper-rules/Frame%20(13).svg",
];

export function HelperWorkRules() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="rules" className="scroll-mt-24 bg-neutral-100 py-10 sm:py-16 px-5 sm:px-12">
      <div className="mx-auto w-full max-w-8xl">
        <h2 className="flex w-full flex-wrap items-center gap-3 text-3xl font-semibold text-[var(--color-neutral-950)] md:text-5xl">
          <WorkRulesIcon className="h-12 w-12 shrink-0" />
          {t.workRules.title}
          <PdfTextLink
            fileName="work-rules.pdf"
            pdfTitle={t.workRules.title}
            pdfLines={t.workRules.steps.map((step) => step.title)}
          >
            {t.workRules.cta}
          </PdfTextLink>
        </h2>
        <p className="mt-3 text-left text-neutral-600">{t.workRules.subtitle}</p>

        {/* Tablet & up: cards */}
        <div className="mt-[48px] hidden items-stretch gap-4 sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8 xl:grid-cols-5 xl:gap-6">
          {t.workRules.steps.map((step, index) => (
            <div
              key={step.title}
              className="flex h-full flex-col gap-3 rounded-2xl bg-stone-100"
            >
              <span className="font-semibold text-neutral-950 text-lg lg:text-xl">
                {step.title}
              </span>
              <p className="flex-1 text-base text-neutral-600">{step.body}</p>
              <div className="flex min-h-[100px] items-end justify-center lg:min-h-[120px]">
                <img
                  src={stepImages[index]}
                  alt={step.alt}
                  className="h-[100px] w-auto max-w-full object-contain lg:h-[120px]"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: dropdowns */}
        <div className="mt-[48px] flex flex-col gap-3 sm:hidden">
          {t.workRules.steps.map((step, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={step.title} className="rounded-2xl bg-stone-100">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-2 pr-4 py-2 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium inline-flex items-center gap-2 text-neutral-950">
                    {step.title}
                  </span>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 text-neutral-950 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div className="flex flex-col gap-3 pr-4 pb-4">
                    <p className="mt-2 text-xs font-normal text-neutral-600">{step.body}</p>
                    <div className="flex mt-4 justify-center">
                      <img
                        src={stepImages[index]}
                        alt={step.alt}
                        className="h-[90px] lg:h-[120px] w-auto max-w-full object-contain"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="mx-auto mt-3 lg:mt-6 flex w-full flex-col items-start gap-3 ">
          <h3 className="w-full text-center text-[30px] font-semibold text-krib-red">
            {t.rules.getAppTitle}
          </h3>
          <AppStoreButtons 
              responsiveMobile
              className=" justify-center flex-row gap-3"
            />
        </div>
      </div>
    </section>
  );
}
