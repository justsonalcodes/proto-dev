/* eslint-disable @next/next/no-img-element */
"use client";

import { SecurePaymentIcon } from "@/components/icons";
import { AppStoreButtons } from "@/components/AppStoreButtons";
import { useLanguage } from "@/i18n/LanguageProvider";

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
      className="scroll-mt-24 bg-white py-16 px-5 sm:px-12"
    >
      <div className="mx-auto w-full max-w-8xl text-center">
        <h2 className="flex flex-wrap items-center gap-3 text-3xl font-semibold text-black md:text-5xl">
          <SecurePaymentIcon className="h-12 w-12 shrink-0" />
          <span>{t.helperGetPaid.title}</span>
        </h2>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {t.helperGetPaid.steps.map((step, index) => (
            <div key={step.title} className="flex flex-col gap-3">
              <div className="flex items-center justify-center">
                <img
                  src={stepImages[index]}
                  alt={step.alt}
                  className="h-[200px] w-auto max-w-full object-contain"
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
              <p className="text-center text-base text-neutral-600">
                {step.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-6 flex w-fit flex-col items-start gap-6">
          <h3 className="w-full text-center text-[30px] font-semibold text-krib-red">
            {t.rules.getAppTitle}
          </h3>
          <AppStoreButtons compact />
        </div>
      </div>
    </section>
  );
}
