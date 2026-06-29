import Link from "next/link";
import type { ReactNode } from "react";

export type HeroRoleButtonProps = {
  title: string;
  subtitle: string;
  ariaLabel: string;
  pointerSide?: "left" | "right";
  align?: "start" | "end";
  avatar: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
};

const bubbleConfig = {
  left: { viewBox: "0 0 427 158", padding: "pl-14 pr-7" },
  right: { viewBox: "0 0 430 158", padding: " pr-14 pl-5" },
} as const;

const wrapperClassName = (align: "start" | "end") =>
  align === "end"
    ? "ml-auto flex max-w-[400px] min-w-[340px] shrink-0 justify-start hover:opacity-90"
    : "flex max-w-[400px] min-w-[340px] shrink-0 justify-start hover:opacity-90";

export function HeroRoleButton({
  title,
  subtitle,
  ariaLabel,
  pointerSide = "left",
  align = "start",
  avatar,
  href,
  onClick,
  className = "",
}: HeroRoleButtonProps) {
  const { padding } = bubbleConfig[pointerSide];
  const flexDirection =
    pointerSide === "left" ? "flex-row" : "flex-row-reverse";

  const content = (
    <span
      className={`relative block w-full min-w-0 shrink-0 transition-transform duration-150 active:scale-[0.98] py-2 lg:py-5 ${className}`}
    >
      <BubbleShell pointerSide={pointerSide} />
      <span
        className={`relative z-10 flex h-full min-h-[100px] shrink-0 items-center justify-center gap-5 sm:gap-4 ${padding} ${flexDirection}`}
      >
        <span className="shrink-0 [&_svg]:h-16 [&_svg]:w-16 lg:[&_svg]:h-[88px] lg:[&_svg]:w-[88px]">
          {avatar}
        </span>
        <span
          className={`flex shrink-0 flex-col justify-center text-[#FAFAFA] ${
            pointerSide === "left"
              ? "items-start text-left"
              : "items-end text-right"
          }`}
        >
          <span className="text-5xl font-extrabold leading-none tracking-tight lg:text-[64px]">
            {title}
          </span>
          <span className="mt-1 text-lg font-semibold leading-tight text-white/95 lg:text-[24px]">
            {subtitle}
          </span>
        </span>
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className={`${wrapperClassName(align)} text-left`}
      >
        {content}
      </button>
    );
  }

  if (href?.startsWith("/")) {
    return (
      <Link href={href} aria-label={ariaLabel} className={wrapperClassName(align)}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} aria-label={ariaLabel} className={wrapperClassName(align)}>
      {content}
    </a>
  );
}

function BubbleShell({ pointerSide }: { pointerSide: "left" | "right" }) {
  const { viewBox } = bubbleConfig[pointerSide];

  if (pointerSide === "left") {
    return (
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={viewBox}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <path
          d="M410.176 0C419.012 0.00014651 426.176 7.16353 426.176 16V142C426.176 150.836 419.012 158 410.176 158H54C45.1634 158 38 150.837 38 142V99.8994L0 79.4727L38 59.0459V16C38 7.16345 45.1634 0 54 0H410.176Z"
          fill="black"
          fillOpacity="0.4"
        />
        <path
          d="M410.176 0C419.012 0.00014651 426.176 7.16353 426.176 16V142C426.176 150.836 419.012 158 410.176 158H54C45.1634 158 38 150.837 38 142V99.8994L0 79.4727L38 59.0459V16C38 7.16345 45.1634 0 54 0H410.176Z"
          stroke="#FAFAFA"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <path
        d="M372.176 0C381.012 0.00014651 388.176 7.16353 388.176 16V57.4746L429.1 79.4727L388.176 101.471V142C388.176 150.836 381.012 158 372.176 158H16C7.16344 158 0 150.837 0 142V16C0 7.16345 7.16345 0 16 0H372.176Z"
        fill="black"
        fillOpacity="0.4"
      />
      <path
        d="M372.176 0C381.012 0.00014651 388.176 7.16353 388.176 16V57.4746L429.1 79.4727L388.176 101.471V142C388.176 150.836 381.012 158 372.176 158H16C7.16344 158 0 150.837 0 142V16C0 7.16345 7.16345 0 16 0H372.176Z"
        stroke="#FAFAFA"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
