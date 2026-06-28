/* eslint-disable @next/next/no-img-element */
"use client";

import { SettingsIcon } from "@/components/icons";
import { useLanguage } from "@/i18n/LanguageProvider";

const stepImages = [
  "/images/helper-rules/Frame%20(11).svg",
  "/images/helper-rules/Frame%20(12).svg",
  "/images/helper-rules/Frame%20(13).svg",
  "/images/helper-rules/Frame%20(14).svg",
  "/images/helper-rules/Frame%20(15).svg",
];

export function HelperWorkRules() {
  const { t } = useLanguage();
  return (
    <section id="rules" className="scroll-mt-24 bg-white py-16 px-5 sm:px-12">
      <div className="mx-auto w-full max-w-8xl text-center">
        <h2 className="flex flex-wrap items-center gap-3 text-3xl font-semibold text-black md:text-5xl">
          <SettingsIcon className="h-12 w-12 shrink-0" />
          {t.workRules.title}
        </h2>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 md:grid-cols-3">
          {t.workRules.steps.map((step, index) => (
            <div key={step.title} className="flex flex-col gap-3">
              <div className="flex items-center justify-center">
                <img
                  src={stepImages[index]}
                  alt={step.alt}
                  className="h-[140px] w-auto max-w-full object-contain"
                />
              </div>
              <div className="mt-4 flex items-center justify-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-krib-red p-2 text-2xl text-neutral-50">
                  {index + 1}
                </span>
                <span className="text-[20px] font-semibold text-neutral-950">
                  {step.title}
                </span>
              </div>
              <p className="text-base text-neutral-600">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
