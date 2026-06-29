"use client";

import { AppStoreButtons } from "@/components/AppStoreButtons";
import { Carousel, type CarouselSlide } from "@/components/ui/Carousel";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

/** Background photos for the owner / helper landing hero carousels. */
type HeroSlideInput = Omit<CarouselSlide, "alt"> & { alt?: string };

const OWNER_SLIDE_IMAGES: HeroSlideInput[] = [
  {
    image: "/images/owner-carousel/PicHero1 (1).png",
    caption: "Welcome",
  },
  {
    image: "/images/owner-carousel/AC Cleaner H@3x 4 (1) copy.png",
    alt: "Helper cleaning an air conditioner for a homeowner",
    caption: "Home services",
  },
  {
    image: "/images/owner-carousel/QR code scanning H@3x 2.png",
    alt: "Homeowner scanning a QR code to confirm a krib job",
    caption: "Easy booking",
  },
];

const HELPER_SLIDE_IMAGES: HeroSlideInput[] = [
  {
    image: "/images/helper-carousel/AC Cleaner H@3x 4 (1) copy.png",
    mobileImage: "/images/helper-carousel/mobile/Property 1=Default (1).png",
    mobileImageWidth: 1206,
    mobileImageHeight: 2301,
    mobileImagePosition: "center center",
    alt: "Helper cleaning an air conditioner on the job",
    caption: "Skilled work",
  },
  {
    image: "/images/helper-carousel/Owner_welcome_H2 2.png",
    mobileImage: "/images/helper-carousel/mobile/Owner_welcome_H2 2 (1).png",
    mobileImageWidth: 1206,
    mobileImageHeight: 2301,
    mobileImagePosition: "center center",
    caption: "Welcome",
  },
  {
    image: "/images/helper-carousel/Owner_welcome_H2 3.png",
    mobileImage: "/images/helper-carousel/mobile/Owner_welcome_H2 3 (1).png",
    mobileImageWidth: 1206,
    mobileImageHeight: 2301,
    mobileImagePosition: "center center",
    alt: "Homeowner welcoming a krib Helper at the door",
    caption: "Trusted work",
  },

];

type HeroProps = {
  variant?: "owner" | "helper";
};

export function Hero({ variant = "owner" }: HeroProps) {
  const { t } = useLanguage();
  const heroCopy = variant === "helper" ? t.helperHero : t.hero;
  const slideImages =
    variant === "helper" ? HELPER_SLIDE_IMAGES : OWNER_SLIDE_IMAGES;

  // Reuse the dictionary's hero alt for the first (welcome) slide.
  const slides: CarouselSlide[] = slideImages.map((slide, i) => ({
    ...slide,
    alt: i === 0 ? heroCopy.alt : (slide.alt ?? ""),
  }));

  return (
    <Carousel
      slides={slides}
      className="relative isolate flex h-[660px] flex-col overflow-hidden text-white md:h-[730px]"
      // dotsBarClassName="pb-0 lg:py-4!"
      overlay={
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-1 h-[55%] bg-linear-to-t from-black via-black/65 to-transparent"
        />
      }
    >
      {/* Hero copy (Navbar floats above this from page level) */}
      <div className="relative z-10 w-full flex flex-1 items-center px-6">
        <div className="max-w-8xl w-full mx-auto lg:mr-auto mt-auto">
          <div className={cn("mt-16 w-full lg:max-w-3xl lg:bg-black/20 p-8 py-3 rounded-3xl lg:mr-auto ")}>
            <h1 className="hero-headline text-center lg:text-left">
              {heroCopy.titleLine1}
              <br />
              {heroCopy.titleLine2}
            </h1>
            <p className="mt-5 text-2xl hidden lg:block font-semibold text-neutral-50 leading-relaxed">
              {heroCopy.subtitle}
            </p>
            <AppStoreButtons
              responsiveMobile
              className="mt-3 lg:mt-7 flex-col lg:flex-row gap-5"
            />
          </div>
        </div>
      </div>
    </Carousel>
  );
}
