"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type ReactNode } from "react";

export type CarouselSlide = {
  image: string;
  alt: string;
  /** Used in dot button aria-labels. */
  caption?: string;
};

type CarouselProps = {
  slides: CarouselSlide[];
  children: ReactNode;
  /** Rendered below the dot indicators. */
  footer?: ReactNode;
  /** Flank the dot indicators on the left / right (e.g. role CTAs). */
  dotsLeft?: ReactNode;
  dotsRight?: ReactNode;
  interval?: number;
  className?: string;
  showDots?: boolean;
};

const DEFAULT_INTERVAL = 6000;

/**
 * Crossfading image carousel with auto-advance, dot navigation, and
 * pause-on-hover / reduced-motion support.
 */
export function Carousel({
  slides,
  children,
  footer,
  dotsLeft,
  dotsRight,
  interval = DEFAULT_INTERVAL,
  className,
  showDots = true,
}: CarouselProps) {
  const count = slides.length;

  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [hover, setHover] = useState(false);

  const goTo = useCallback(
    (i: number) => setIndex(((i % count) + count) % count),
    [count],
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced || hover || count <= 1) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % count),
      interval,
    );
    return () => window.clearInterval(id);
  }, [reduced, hover, count, interval]);

  return (
    <section
      className={className}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="absolute inset-0 -z-10">
        {slides.map((slide, i) => (
          <Image
            key={slide.image}
            src={slide.image}
            alt={slide.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover object-[center_0%] brightness-[0.72] transition-opacity duration-[1200ms] ease-in-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {children}

      {(dotsLeft || dotsRight || (showDots && count > 1)) && (
        <div
          className={`relative z-10 mx-auto flex w-full max-w-lg flex-col gap-5 px-5 pb-16 lg:max-w-none lg:flex-row lg:items-end lg:gap-4  ${
            dotsLeft || dotsRight ? "lg:justify-between" : "lg:justify-center"
          }`}
        >
          {dotsLeft && (
            <div className="order-1 flex w-full min-w-0 flex-col items-stretch gap-4 lg:order-none lg:w-auto lg:flex-1 lg:items-start">
              {dotsLeft}
            </div>
          )}
          {showDots && count > 1 && (
            <div className="order-last flex w-full shrink-0 items-center justify-center gap-2.5 pb-1 lg:order-none lg:w-auto lg:self-end">
              {slides.map((slide, i) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show slide ${i + 1} of ${count}${
                    slide.caption ? `: ${slide.caption}` : ""
                  }`}
                  aria-current={i === index ? "true" : undefined}
                  className={`h-6 w-6 rounded-full border-2 transition-all duration-300 cursor-pointer ${
                    i === index
                      ? " border-white bg-white"
                      : ""
                  }`}
                />
              ))}
            </div>
          )}
          {dotsRight && (
            <div className="order-2 flex w-full min-w-0 flex-col items-stretch gap-4 lg:order-none lg:w-auto lg:flex-1 lg:items-end">
              {dotsRight}
            </div>
          )}
        </div>
      )}

      {footer}
    </section>
  );
}
