/* eslint-disable @next/next/no-img-element */
"use client";

import { GetPaidIcon } from "@/components/icons";
import { AppStoreButtons } from "@/components/AppStoreButtons";
import { useLanguage } from "@/i18n/LanguageProvider";
import { PdfTextLink } from "../ui/PdfTextLink";
import { TextWithBreaks } from "../ui/TextWithBreaks";

const stepImages = [
  "/images/helper-getpaid/Frame%20102.svg",
  "/images/helper-getpaid/Frame%20103.svg",
  "/images/helper-getpaid/Frame%20104.svg",
  "/images/helper-getpaid/Frame%20105.svg",
];

export function HelperGetPaid() {
  const { t } = useLanguage();
  return (
    <section
      id="get-paid"
       className="scroll-mt-24 bg-white py-10 sm:py-16 px-5 sm:px-12"
    >
      <div className="mx-auto w-full max-w-8xl">
        <h2 className="flex w-full items-start gap-3 text-3xl font-semibold text-[var(--color-neutral-950)] md:items-center md:text-5xl">
          <GetPaidIcon className="h-12 w-12 shrink-0" />
          <TextWithBreaks>{t.helperGetPaid.title}</TextWithBreaks>
          <PdfTextLink
            pdfTitle={t.howHelper.title}
            pdfLines={t.howHelper.steps.map((step) => step.title)}
            >
            {t.helperGetPaid.cta}
          </PdfTextLink>
        </h2>
        <p className="mt-3 text-left text-neutral-600">{t.helperGetPaid.subtitle}</p>

        <div className="mt-[48px] grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {t.helperGetPaid.steps.map((step, index) => (
            <div
              key={step.title}
              className="flex flex-col gap-0 sm:gap-2 rounded-2xl"
            >
              <span className="font-semibold text-neutral-950 text-lg lg:text-xl">
                {step.title}
              </span>
              <p className="text-base text-neutral-600">{step.body}</p>
              <div className="flex mt-4 justify-center">
                <img
                  src={stepImages[index]}
                  alt={step.alt}
                  className="h-[140px] w-auto max-w-full object-contain lg:h-[150px]"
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
