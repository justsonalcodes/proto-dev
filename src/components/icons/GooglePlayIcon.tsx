import type { IconProps } from "./types";

/** Google Play Store logo — four-color triangle. */
export function GooglePlayIcon({ className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12 3.84 21.85C3.34 21.61 3 21.09 3 20.5Z"
        fill="#00D2FF"
      />
      <path
        d="M16.81 15.12 6.05 21.34 14.54 12.85 16.81 15.12Z"
        fill="#FF3A44"
      />
      <path
        d="M20.16 10.81c.34.27.59.69.59 1.19s-.22.92-.57 1.19l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.3Z"
        fill="#FFD300"
      />
      <path
        d="M16.81 8.88 6.05 2.66 14.54 11.15 16.81 8.88Z"
        fill="#00E676"
      />
    </svg>
  );
}
