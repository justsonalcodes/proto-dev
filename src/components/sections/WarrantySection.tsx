"use client";

import { ShieldCheckIcon } from "@/components/icons";
import { PdfDownloadButton } from "@/components/ui/PdfDownloadButton";
import { useLanguage } from "@/i18n/LanguageProvider";

const stepImages = [
  "/images/warranty-step-1.svg",
  "/images/warranty-step-2.svg",
  "/images/warranty-step-3.svg",
];

export function WarrantySection() {
  const { t } = useLanguage();
  return (
    <section id="warranty" className="scroll-mt-24 bg-stone-100 py-20 px-12">
      <div className="mx-auto w-full max-w-8xl text-center">
        <h2 className="flex flex-wrap items-center justify-center gap-2 text-3xl font-semibold text-black md:text-5xl">
          <ShieldCheckIcon className="h-12 w-12 shrink-0" />
          {t.warranty.title}
        </h2>
        <p className="mt-3 text-neutral-600">{t.warranty.subtitle}</p>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {t.warranty.steps.map((step, index) => (
            <div key={step.label}>
              <div className="flex h-40 items-center justify-center">
                <img
                  src={stepImages[index]}
                  alt={step.alt}
                  width={280}
                  height={160}
                  className="h-full w-auto max-w-full object-contain"
                />
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 font-semibold">
                <span className="text-krib-red">●</span> {step.label}
              </div>
            </div>
          ))}
        </div>

        <PdfDownloadButton className="mt-10" size="sm">
          {t.warranty.cta}
        </PdfDownloadButton>
      </div>
    </section>
  );
}
