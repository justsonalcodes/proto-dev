import { AppleIcon, GooglePlayIcon } from "@/components/icons";

type Props = {
  className?: string;
  /** Size buttons to their content instead of stretching to the container width. */
  compact?: boolean;
};

const buttonBaseClassName =
  "flex items-center justify-center gap-0 rounded-lg bg-black px-3 py-3 text-white transition-colors hover:bg-stone-900 border border-neutral-600 md:justify-start md:gap-3 md:px-4";

/**
 * Google Play + App Store download buttons.
 * Used in the hero and the Invite & Earn section.
 */
export function AppStoreButtons({ className = "", compact = false }: Props) {
  const gridClassName = compact ? "inline-grid w-auto" : "grid w-full";
  const buttonClassName = compact
    ? `${buttonBaseClassName} w-auto`
    : `${buttonBaseClassName} w-full`;

  return (
    <div className={`${gridClassName} grid-cols-2 gap-6 ${className}`}>
      <a href="#download" className={buttonClassName}>
        <GooglePlayIcon className="h-[46px] w-[46px] shrink-0" />
        <span className="hidden flex-col text-left md:flex">
          <span className="block text-base font-medium leading-none">GET IT ON</span>
          <span className="block text-[20px] font-semibold leading-tight ">Google Play</span>
        </span>
      </a>
      <a href="#download" className={buttonClassName}>
        <AppleIcon className="h-[53px] w-[53px] shrink-0" />
        <span className="hidden flex-col text-left md:flex">
          <span className="block text-base font-medium leading-none">Download on the</span>
          <span className="block text-[24px] font-semibold leading-tight">App Store</span>
        </span>
      </a>
    </div>
  );
}
