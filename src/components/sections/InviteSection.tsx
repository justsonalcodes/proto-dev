"use client";

import { FileDownloadIcon, UserPlusIcon } from "@/components/icons";
import { AppStoreButtons } from "@/components/AppStoreButtons";
import { useLanguage } from "@/i18n/LanguageProvider";

export function InviteSection() {
  const { t } = useLanguage();
  return (
    <section id="invite" className="scroll-mt-24 bg-white py-20 px-12">
      <div className="mx-auto grid w-full max-w-8xl items-center gap-10 md:grid-cols-2">
        <div>
          <div className="flex flex-col gap-4">
            <h2 className="flex flex-wrap items-center gap-2 text-3xl font-semibold text-black md:text-5xl">
              <UserPlusIcon className="h-12 w-12 shrink-0" />
              {t.invite.title}
            </h2>

            <div>
              <p className="text-lg">
                {t.invite.ownerPrefix}{" "}
                <span className="font-semibold text-krib-red">{t.invite.ownerReward}</span>
              </p>
              <p className="text-lg">
                {t.invite.helperPrefix}{" "}
                <span className="font-semibold text-krib-red">{t.invite.helperReward}</span>
              </p>
            </div>
            <p className="mt-2 text-sm text-stone-600">{t.invite.subtitle}</p>
          </div>

          <AppStoreButtons className="mt-5" />

          <a
            href="#download"
            className="mt-4 inline-flex items-center gap-2 text-sm text-stone-700 transition-colors hover:text-krib-red"
          >
            {t.invite.referralCta}
            <FileDownloadIcon className="h-5 w-5 shrink-0" />
          </a>
        </div>

        <div className="flex h-80 items-center justify-center md:h-96">
          <img
            src="/images/invite-illustration.svg"
            alt={t.invite.alt}
            width={432}
            height={386}
            className="h-full w-auto max-w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
