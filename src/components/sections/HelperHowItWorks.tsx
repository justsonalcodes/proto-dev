/* eslint-disable @next/next/no-img-element */
"use client";

import { SettingsIcon } from "@/components/icons";
import { useLanguage } from "@/i18n/LanguageProvider";
import { PdfTextLink } from "../ui/PdfTextLink";
import { AppStoreButtons } from "../AppStoreButtons";

const stepImagesByLocale = {
  en: [
    "/images/helper-how-it-work/Frame%2022%20(1).svg",
    "/images/helper-how-it-work/Frame%2023.svg",
    "/images/helper-how-it-work/Frame%2080.svg",
    "/images/helper-how-it-work/Frame%2081.svg",
  ],
  th: [
    "/images/helper-how-it-work/th/Frame%2022.svg",
    "/images/helper-how-it-work/th/Frame%2023%20(1).svg",
    "/images/helper-how-it-work/th/Frame%2080%20(1).svg",
    "/images/helper-how-it-work/th/Frame%2081%20(1).svg",
  ],
} as const;

export function HelperHowItWorks() {
  const { t, locale } = useLanguage();
  const stepImages = stepImagesByLocale[locale];
  return (
    <section id="how" className="scroll-mt-24 bg-white py-10 sm:py-16 px-5 sm:px-12">
      <div className="mx-auto w-full max-w-8xl text-center">
        <h2 className="flex w-full flex-wrap items-center gap-3 text-3xl font-semibold text-black md:text-5xl">
          <SettingsIcon className="h-12 w-12 shrink-0" />
          {t.howHelper.title}
          <PdfTextLink
            pdfTitle={t.howHelper.title}
            pdfLines={t.howHelper.steps.map((step) => step.title)}
          >
            {t.howHelper.cta}
          </PdfTextLink>
        </h2>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {t.howHelper.steps.map((step, index) => (
            <div key={step.title} className="flex flex-col gap-3">
              <div className="flex items-center justify-center">
                <img
                  src={stepImages[index]}
                  alt={step.alt}
                  className="h-[200px] w-auto max-w-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-3 lg:mt-6 flex w-fit flex-col items-start gap-3 ">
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
