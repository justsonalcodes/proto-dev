import { AppleIcon, GooglePlayIcon } from "@/components/icons";

type Props = {
  className?: string;
};

/**
 * Google Play + App Store download buttons.
 * Used in the hero and the Invite & Earn section.
 */
export function AppStoreButtons({ className = "" }: Props) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a
        href="#download"
        className="flex items-center gap-2 rounded-lg bg-black px-3 py-2 text-white transition-colors hover:bg-stone-900 sm:gap-2.5 sm:rounded-xl sm:px-4 sm:py-2.5 lg:gap-3 lg:px-5 lg:py-3"
      >
        <GooglePlayIcon className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12" />
        <span className="text-left leading-tight">
          <span className="block text-[0.625rem] font-medium leading-none sm:text-xs lg:text-sm">GET IT ON</span>
          <span className="block text-base font-semibold leading-tight sm:text-lg lg:text-2xl">Google Play</span>
        </span>
      </a>
      <a
        href="#download"
        className="flex items-center gap-2 rounded-lg bg-black px-3 py-2 text-white transition-colors hover:bg-stone-900 sm:gap-2.5 sm:rounded-xl sm:px-4 sm:py-2.5 lg:gap-3 lg:px-5 lg:py-3"
      >
        <AppleIcon className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12" />
        <span className="text-left leading-tight">
          <span className="block text-[0.625rem] font-medium leading-none sm:text-xs lg:text-sm">Download on the</span>
          <span className="block text-base font-semibold leading-tight sm:text-lg lg:text-2xl">App Store</span>
        </span>
      </a>
    </div>
  );
}
