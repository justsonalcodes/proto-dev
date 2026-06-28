import type { IconProps } from "./types";
import { GOOGLE_PLAY_ICON_IMAGE } from "./google-play-icon-image";

/** Google Play Store logo from brand artwork (53×53). */
export function GooglePlayIcon({ className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 53 53"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <image
        href={GOOGLE_PLAY_ICON_IMAGE}
        width="53"
        height="53"
        preserveAspectRatio="xMidYMid meet"
      />
    </svg>
  );
}
