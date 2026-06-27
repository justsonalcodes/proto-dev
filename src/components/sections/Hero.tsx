"use client";

import { AppStoreButtons } from "@/components/AppStoreButtons";
import { Carousel, type CarouselSlide } from "@/components/ui/Carousel";
import { useLanguage } from "@/i18n/LanguageProvider";

/**
 * Background photos that rotate behind the hero. The original owner-welcome
 * shot stays first so the first paint / LCP image is unchanged; the rest are
 * the same home-service photos used elsewhere in the app.
 */
type HeroSlideInput = Omit<CarouselSlide, "alt"> & { alt?: string };

const SLIDE_IMAGES: HeroSlideInput[] = [
  {
    image: "/images/hero-owner-welcome.png",
    caption: "Welcome",
  },
  {
    image: "/images/hero-ceiling-light-install.png",
    alt: "Helper installing a ceiling light while a homeowner watches",
    caption: "Home services",
  },
  {
    image: "/images/hero-bakery-collaboration.png",
    alt: "krib helpers collaborating in a professional bakery kitchen",
    caption: "Skilled work",
  },
  {
    image: "/images/hero-kitchen-consultation.png",
    alt: "krib helper discussing work with a homeowner in the kitchen",
    caption: "Clear terms",
  },
];

export function Hero() {
  const { t } = useLanguage();

  // Reuse the dictionary's hero alt for the first (welcome) slide.
  const slides: CarouselSlide[] = SLIDE_IMAGES.map((slide, i) => ({
    ...slide,
    alt: i === 0 ? t.hero.alt : slide.alt ?? "",
  }));

  return (
    <Carousel
      slides={slides}
      className="relative isolate flex h-[560px] flex-col overflow-hidden text-white md:h-[640px]"
    >
      {/* Dark scrim for text contrast (sits above the carousel images, below copy) */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

      {/* Hero copy (Navbar floats above this from page level) */}
      <div className="relative z-10 mx-auto flex max-w-8xl flex-1 items-center px-6">
        <div className="mt-16 max-w-xl">
          <h1 className="hero-headline">
            {t.hero.titleLine1}
            <br />
            {t.hero.titleLine2}
          </h1>
          <p className="mt-5 text-base text-white/85 md:text-lg">
            {t.hero.subtitle}
          </p>
          <AppStoreButtons className="mt-7" />
        </div>
      </div>
    </Carousel>
  );
}
