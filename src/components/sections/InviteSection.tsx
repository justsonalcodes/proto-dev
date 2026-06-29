"use client";

import { UserPlusIcon } from "@/components/icons";
import { AppStoreButtons } from "@/components/AppStoreButtons";
import { useLanguage } from "@/i18n/LanguageProvider";
import { PdfTextLink } from "../ui/PdfTextLink";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
};

export function InviteSection({ className }: Props) {
  const { t } = useLanguage();
  return (
    <section
      id="invite"
      className={cn(
        "scroll-mt-24 bg-neutral-50 py-20 px-5 sm:px-12",
        className,
      )}
    >
      <div className="mx-auto grid w-full max-w-8xl items-center gap-10 md:grid-cols-2">
        <div>
          <div className="flex flex-col gap-4">
            <h2 className="flex w-full flex-wrap items-center gap-2 text-3xl font-semibold text-black md:text-5xl">
              <UserPlusIcon className="h-12 w-12 shrink-0" />
              {t.invite.title}
              <PdfTextLink
                pdfTitle={t.invite.referralCta}
                pdfLines={[t.invite.subtitle]}
              >
                {t.invite.referralCta}
              </PdfTextLink>
            </h2>
            <p className="mt-3 text-left text-neutral-600">{t.invite.subtitle}</p>

            <div className="leading-9">
              <p className="text-2xl md:text-[32px]">
                {t.invite.ownerPrefix}{" "}
                <span className=" text-krib-red text-nowrap">{t.invite.ownerReward}</span>
              </p>
              <p className="text-2xl md:text-[32px]">
                {t.invite.helperPrefix}{" "}
                <span className=" text-krib-red text-nowrap">{t.invite.helperReward}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex h-72 items-center justify-center md:row-span-2 md:h-96 md:justify-end">
          <img
            src="/images/invite-illustration.svg"
            alt={t.invite.alt}
            width={432}
            height={386}
            className="h-full w-auto max-w-full object-contain"
          />
        </div>

        <div className="mt-3 flex w-full flex-col items-start justify-center gap-3">
          <p className="w-full text-left text-[30px] font-semibold text-krib-red">
            {t.rules.getAppTitle}
          </p>
          <AppStoreButtons
            responsiveMobile
            className=" justify-start flex-row gap-3"
          />
        </div>
      </div>
    </section>
  );
}
