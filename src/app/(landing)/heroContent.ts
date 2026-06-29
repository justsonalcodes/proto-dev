import type { Locale } from "@/i18n/dictionaries";

/**
 * Self-contained bilingual (EN / TH) copy for the mockup hero, kept separate
 * from the shared `dictionaries.ts` so the hero is its own new module. Driven by
 * the active locale from LanguageProvider, so the language switch updates it live.
 */

export type HeroSlide = {
  image: string;
  /** Portrait crop for viewports below `lg`. */
  mobileImage?: string;
  mobileImageWidth?: number;
  mobileImageHeight?: number;
  /** CSS object-position for the desktop image (default: `center top`). */
  imagePosition?: string;
  /** Big number shown in the calendar stat badge. */
  value: string;
  /** One-line caption under the badge. */
  caption: string;
  alt: string;
};

export type HeroRoleButtonCopy = {
  title: string;
  subtitle: string;
  ariaLabel: string;
};

export type HeroContent = {
  wordmarkSrc: string;
  wordmarkAlt: string;
  description1: string;
  guaranteeLine: string;
  ownerButton: HeroRoleButtonCopy;
  helperButton: HeroRoleButtonCopy;
  slides: HeroSlide[];
};

/** Background photos are the same in every locale. */
const SLIDE_IMAGES = [
  {
    image: "/images/hero-ceiling-light-install.png",
    mobileImage: "/images/landing-mobile/Warm connected_landscape 4.png",
    mobileImageWidth: 1206,
    mobileImageHeight: 2622,
    imagePosition: "center top",
  },
  {
    image: "/images/hero-bakery-collaboration.png",
    mobileImage: "/images/landing-mobile/PicLandM.png",
    mobileImageWidth: 1206,
    mobileImageHeight: 2622,
    imagePosition: "center top",
  },
  {
    image: "/images/hero-kitchen-consultation.png",
    mobileImage: "/images/landing-mobile/Property 1=Default.png",
    mobileImageWidth: 1206,
    mobileImageHeight: 2622,
    imagePosition: "center top",
  },
] as const;

const en: HeroContent = {
  wordmarkSrc: "/images/hero-wordmark-en.svg",
  wordmarkAlt: "krib — Skill Made Visible",
  description1:
    "krib is a Helper App for booking trusted people for everyday jobs. with visible skills and clear terms before you hire.",
  guaranteeLine: "Risk-Free. Money Back.",
  ownerButton: {
    title: "Owner",
    subtitle: "seeks workers",
    ariaLabel: "Owner seeks workers",
  },
  helperButton: {
    title: "Helper",
    subtitle: "gets job offers",
    ariaLabel: "Helper to get jobs",
  },
  slides: [
    {
      ...SLIDE_IMAGES[0],
      value: "85",
      caption: "professional home service",
      alt: "Helper installing a ceiling light while a homeowner watches",
    },
    {
      ...SLIDE_IMAGES[1],
      value: "92",
      caption: "skilled workers on the job",
      alt: "krib helpers collaborating in a professional bakery kitchen",
    },
    {
      ...SLIDE_IMAGES[2],
      value: "95",
      caption: "skills made visible",
      alt: "krib helper discussing work with a homeowner in the kitchen",
    },
  ],
};

const th: HeroContent = {
  wordmarkSrc: "/images/hero-wordmark-th.svg",
  wordmarkAlt: "krib — ทักษะที่มองเห็นได้",
  description1:
    "krib เป็นแอป Helper สำหรับจองผู้ช่วยที่ไว้ใจได้ทำงานในชีวิตประจำวัน เห็นทักษะชัดเจนและเงื่อนไขก่อนจ้าง",
  guaranteeLine: "ไม่เสี่ยง คืนเงินได้",
  ownerButton: {
    title: "Owner",
    subtitle: "เพื่อหาคนทำงาน",
    ariaLabel: "เจ้าของหาคนช่วย",
  },
  helperButton: {
    title: "Helper",
    subtitle: "เพื่อรับงาน",
    ariaLabel: "Helper รับงาน",
  },
  slides: [
    {
      ...SLIDE_IMAGES[0],
      value: "85",
      caption: "บริการบ้านมืออาชีพ",
      alt: "ผู้ช่วยติดตั้งไฟเพดานขณะเจ้าของบ้านมองดู",
    },
    {
      ...SLIDE_IMAGES[1],
      value: "92",
      caption: "คนทำงานที่มีทักษะ",
      alt: "ผู้ช่วย krib ทำงานร่วมกันในครัวเบเกอรี",
    },
    {
      ...SLIDE_IMAGES[2],
      value: "95",
      caption: "ทักษะชัดเจน มองเห็นได้",
      alt: "ผู้ช่วย krib คุยงานกับเจ้าของบ้านในห้องครัว",
    },
  ],
};

export const heroContent: Record<Locale, HeroContent> = { en, th };
