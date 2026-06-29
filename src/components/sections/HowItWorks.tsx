/* eslint-disable @next/next/no-img-element */
"use client";

import { SettingsIcon } from "@/components/icons";
import { PdfDownloadButton } from "@/components/ui/PdfDownloadButton";
import { useLanguage } from "@/i18n/LanguageProvider";
import { PdfTextLink } from "../ui/PdfTextLink";
import { AppStoreButtons } from "../AppStoreButtons";

const stepImages = [
  "/images/how-it-works-step-1.svg",
  "/images/how-it-works-step-2.svg",
  "/images/how-it-works-step-3.svg",
];

export function HowItWorks() {
  const { t } = useLanguage();
  return (
    <section id="how" className="scroll-mt-24 bg-white py-16 px-5 sm:px-12">
      <div className="mx-auto w-full max-w-8xl text-center">
        <h2 className="flex flex-wrap items-center gap-3 text-3xl font-semibold text-black md:text-5xl">
          <SettingsIcon className="h-12 w-12 shrink-0" />
          <div className="flex items-center justify-center gap-2">
          {t.how.title}
          <PdfTextLink pdfTitle={t.how.title} pdfLines={t.how.steps.map((step) => step.title)}>
            {t.how.cta}
          </PdfTextLink>
          </div>
        </h2>
        {/* <p className="mt-3 text-neutral-600">{t.how.subtitle}</p> */}

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {t.how.steps.map((step, index) => (
            <div key={step.title} className="flex flex-col gap-3">
              <div className="flex  items-center justify-center">
                <img
                  src={stepImages[index]}
                  alt={step.alt}
                  width={280}
                  height={160}
                  className="h-full w-auto max-w-full object-contain"
                />
              </div>
              <div className="mt-4 flex items-center justify-center gap-2">
                <span className="flex h-8 w-8 p-2 items-center justify-center rounded-full bg-krib-red text-2xl text-neutral-50">
                  {index + 1}
                </span>
                <span className="font-semibold text-neutral-950 text-[20px]">{step.title}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 mx-auto flex w-fit flex-col items-start gap-6">
          <h3 className="text-[30px] w-full font-semibold text-center text-krib-red">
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
