"use client";

import Image from "next/image";
import { AppStoreButtons } from "@/components/ui/AppStoreButtons";
import { useLanguage } from "@/i18n/LanguageProvider";

const heroImageSrc = "/images/hero-owner-welcome.png";

export function Hero() {
  const { t } = useLanguage();
  return (
    <section className="relative">
      <div className="relative h-[560px] overflow-hidden md:h-[640px]">
        <Image
          src={heroImageSrc}
          alt={t.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-left"
        />
        {/* Dark scrim for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

        {/* Hero copy (Navbar floats above this from page level) */}
        <div className="relative z-10 mx-auto flex h-full max-w-6xl items-center px-6">
          <div className="mt-16 max-w-xl text-white">
            <h1 className="hero-headline">
              {t.hero.titleLine1}
              <br />
              {t.hero.titleLine2}
            </h1>
            <p className="mt-5 text-base text-white/85 md:text-lg">{t.hero.subtitle}</p>
            <AppStoreButtons className="mt-7" />
          </div>
        </div>
      </div>
    </section>
  );
}
