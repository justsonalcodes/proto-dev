/* eslint-disable @next/next/no-img-element */
"use client";

import { ShieldCheckIcon } from "@/components/icons";
import { PdfDownloadButton } from "@/components/ui/PdfDownloadButton";
import { useLanguage } from "@/i18n/LanguageProvider";
import { PdfTextLink } from "../ui/PdfTextLink";
import { AppStoreButtons } from "../AppStoreButtons";

const stepImages = [
  "/images/warranty-step-3.svg",
  "/images/warranty-step-2.svg",
  "/images/warranty-step-1.svg",
];

const stepIcons = [
  "/images/file-text.svg",
  "/images/repeat.svg",
  "/images/hand-coins.svg",
];

export function WarrantySection() {
  const { t } = useLanguage();
  return (
    <section id="warranty" className="scroll-mt-24 bg-white py-16 px-5 sm:px-12">
      <div className="mx-auto w-full max-w-8xl text-center">
        <h2 className="flex flex-wrap items-center justify-start gap-2 text-3xl font-semibold text-black md:text-5xl">
          <ShieldCheckIcon className="h-12 w-12 shrink-0" />
          {t.warranty.title}
        </h2>
        <p className="mt-3 text-left text-neutral-600">
          {t.warranty.subtitle} {"  "}
          <PdfTextLink
            pdfTitle={t.warranty.title}
            pdfLines={[t.warranty.subtitle]}
            mobileIcon={false}
          >
            {t.warranty.cta}
          </PdfTextLink>
        </p>

        <div className="mt-14 flex flex-col justify-between gap-8 md:flex-row">
          {t.warranty.steps.map((step, index) => (
            <div key={step.label} className="flex flex-col">
              <div className="flex h-[200px] items-center justify-center md:h-[320px]">
                <img
                  src={stepImages[index]}
                  alt={step.alt}
                  className="h-full w-auto max-w-full object-contain"
                />
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 font-semibold">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-krib-red">
                  <img
                    src={stepIcons[index]}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5"
                    aria-hidden
                  />
                </span>
                <span>{step.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 mx-auto flex w-fit flex-col items-start gap-6">
          <h3 className="text-[30px] font-semibold w-full text-center text-krib-red">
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
