"use client";

import { AppleIcon, GooglePlayIcon } from "@/components/icons";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

type Size = "xs" | "small" | "default";

type StyleConfig = {
  containerGap: string;
  buttonBase: string;
  button: string;
  googleIcon: string;
  appleIcon: string;
  googleLabelTop: string;
  googleLabelBottom: string;
  appleLabelTop: string;
  appleLabelBottom: string;
};

type Props = {
  className?: string;
  size?: Size;
  /** Use xs sizing below lg and `size` at lg and above. */
  responsiveMobile?: boolean;
  /** Size buttons to their content instead of stretching to the container width. */
  compact?: boolean;
};

const buttonBaseClassName =
  "flex items-center justify-start gap-3 rounded-lg bg-black text-white transition-colors hover:bg-stone-900 border border-neutral-600 px-3 py-3 md:px-4";

const sizeConfig: Record<Size, StyleConfig> = {
  default: {
    containerGap: "gap-6",
    buttonBase: buttonBaseClassName,
    button: "max-w-[226px] min-w-[226px] px-3 py-3 md:px-4",
    googleIcon: "h-[46px] w-[46px]",
    appleIcon: "h-[53px] w-[53px]",
    googleLabelTop: "text-base",
    googleLabelBottom: "text-[20px]",
    appleLabelTop: "text-base",
    appleLabelBottom: "text-[24px]",
  },
  small: {
    containerGap: "gap-3",
    buttonBase: buttonBaseClassName,
    button: "max-w-[179px] min-w-[179px] px-2 py-2",
    googleIcon: "h-9 w-9 md:h-10 md:w-10",
    appleIcon: "h-10 w-10 md:h-11 md:w-11",
    googleLabelTop: "text-xs",
    googleLabelBottom: "text-sm",
    appleLabelTop: "text-xs",
    appleLabelBottom: "text-base",
  },
  xs: {
    containerGap: "gap-2",
    buttonBase:
      "flex items-center justify-start gap-2 rounded-lg bg-black text-white transition-colors hover:bg-stone-900 border border-neutral-600 px-2 py-1.5",
    button: "max-w-[140px] min-w-[140px]",
    googleIcon: "h-7 w-7",
    appleIcon: "h-8 w-8",
    googleLabelTop: "text-[10px]",
    googleLabelBottom: "text-xs",
    appleLabelTop: "text-[10px]",
    appleLabelBottom: "text-sm",
  },
};

/** xs on mobile, paired desktop size at lg+. Class strings must be literal for Tailwind. */
const responsiveSizeConfig: Record<"default" | "small", StyleConfig> = {
  default: {
    containerGap: "gap-2 lg:gap-6",
    buttonBase:
      "flex items-center justify-start gap-2 rounded-lg bg-black text-white transition-colors hover:bg-stone-900 border border-neutral-600 px-2 py-1.5 lg:gap-3 lg:px-2  lg:md:px-4",
    button:
      "max-w-[140px] min-w-[140px] lg:max-w-[226px] lg:min-w-[226px] lg:px-2 lg:md:px-4",
    googleIcon: "h-7 w-7 lg:h-[46px] lg:w-[46px]",
    appleIcon: "h-8 w-8 lg:h-[53px] lg:w-[53px]",
    googleLabelTop: "text-[10px] lg:text-base",
    googleLabelBottom: "text-xs lg:text-[20px]",
    appleLabelTop: "text-[10px] lg:text-base",
    appleLabelBottom: "text-sm lg:text-[24px]",
  },
  small: {
    containerGap: "gap-2 lg:gap-3",
    buttonBase:
      "flex items-center justify-start gap-2 rounded-lg bg-black text-white transition-colors hover:bg-stone-900 border border-neutral-600 px-2 py-1.5 lg:gap-3 lg:px-2 lg:py-2",
    button:
      "max-w-[140px] min-w-[140px] lg:max-w-[179px] lg:min-w-[179px] lg:px-2 lg:py-2",
    googleIcon: "h-7 w-7 lg:h-9 lg:w-9 lg:md:h-10 lg:md:w-10",
    appleIcon: "h-8 w-8 lg:h-10 lg:w-10 lg:md:h-11 lg:md:w-11",
    googleLabelTop: "text-[10px] lg:text-xs",
    googleLabelBottom: "text-xs lg:text-sm",
    appleLabelTop: "text-[10px] lg:text-xs",
    appleLabelBottom: "text-sm lg:text-base",
  },
};

function getStyles(size: Size, responsiveMobile?: boolean): StyleConfig {
  if (responsiveMobile && size !== "xs") {
    return responsiveSizeConfig[size];
  }
  return sizeConfig[size];
}

const stackedLayoutClassName =
  "max-lg:[&.flex-col]:mx-auto max-lg:[&.flex-col]:w-auto max-lg:[&.flex-col]:items-center max-lg:[&.flex-col>a]:w-auto";

/**
 * Google Play + App Store download buttons.
 * Used in the hero and the Invite & Earn section.
 */
export function AppStoreButtons({
  className,
  size = "default",
  responsiveMobile = false,
  compact = false,
}: Props) {
  const { t } = useLanguage();
  const styles = getStyles(size, responsiveMobile);

  return (
    <div
      className={cn(
        compact ? "inline-flex w-auto" : "flex w-full",
        styles.containerGap,
        stackedLayoutClassName,
        className,
      )}
    >
      <a
        href="#download"
        className={cn(
          styles.buttonBase,
          styles.button,
          compact ? "w-auto" : "w-full",
        )}
      >
        <GooglePlayIcon className={cn(styles.googleIcon, "shrink-0")} />
        <span className="flex flex-col text-left">
          <span className={cn("block font-medium leading-none", styles.googleLabelTop)}>
            {t.appStore.googleTop}
          </span>
          <span className={cn("block font-semibold leading-tight", styles.googleLabelBottom)}>
            {t.appStore.googleBottom}
          </span>
        </span>
      </a>
      <a
        href="#download"
        className={cn(
          styles.buttonBase,
          styles.button,
          compact ? "w-auto" : "w-full",
        )}
      >
        <AppleIcon className={cn(styles.appleIcon, "shrink-0")} />
        <span className="flex flex-col text-left">
          <span className={cn("block font-medium leading-none", styles.appleLabelTop)}>
            {t.appStore.appleTop}
          </span>
          <span className={cn("block font-semibold leading-tight", styles.appleLabelBottom)}>
            {t.appStore.appleBottom}
          </span>
        </span>
      </a>
    </div>
  );
}
