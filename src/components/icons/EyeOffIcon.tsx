import type { IconProps } from "./types";

export type EyeOffIconProps = IconProps & {
  /** Compact eye-off (default), or large eye-off for chip displays. */
  variant?: "default" | "large";
};

/** Eye with slash — stroke style, inherits currentColor. */
export function EyeOffIcon({ className, variant = "default" }: EyeOffIconProps) {
  if (variant === "large") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M21.4658 10.152C26.1246 9.59679 30.837 10.5816 34.8836 12.9561C38.9301 15.3305 42.0883 18.9641 43.8758 23.302C44.0425 23.751 44.0425 24.245 43.8758 24.694C43.1408 26.476 42.1694 28.151 40.9878 29.674"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M28.1678 28.316C27.0362 29.409 25.5206 30.0137 23.9474 30.0001C22.3742 29.9864 20.8693 29.3554 19.7569 28.2429C18.6444 27.1305 18.0134 25.6256 17.9997 24.0524C17.9861 22.4793 18.5908 20.9636 19.6838 19.832"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M34.958 34.9981C32.305 36.5696 29.345 37.5521 26.2788 37.8789C23.2126 38.2056 20.1119 37.869 17.1873 36.8918C14.2627 35.9147 11.5824 34.3198 9.32846 32.2156C7.07449 30.1113 5.29954 27.5468 4.12403 24.6961C3.95735 24.247 3.95735 23.7531 4.12403 23.3041C5.8973 19.0038 9.01738 15.3946 13.016 13.0181"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 4L44 44"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8.94434 4.22991C10.8855 3.99858 12.849 4.40893 14.5351 5.39829C16.2211 6.38764 17.537 7.90164 18.2818 9.70908C18.3513 9.89617 18.3513 10.102 18.2818 10.2891C17.9756 11.0316 17.5708 11.7295 17.0785 12.3641"
        stroke="currentColor"
        strokeWidth="1.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.7368 11.7984C11.2653 12.2538 10.6338 12.5058 9.97828 12.5001C9.32278 12.4944 8.69575 12.2315 8.23223 11.768C7.76871 11.3045 7.50579 10.6774 7.50009 10.0219C7.4944 9.36644 7.74638 8.73493 8.20178 8.26343"
        stroke="currentColor"
        strokeWidth="1.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5656 14.5824C13.4602 15.2372 12.2268 15.6466 10.9492 15.7827C9.67165 15.9189 8.37973 15.7786 7.16113 15.3715C5.94253 14.9643 4.82576 14.2998 3.88661 13.423C2.94746 12.5462 2.2079 11.4777 1.7181 10.2899C1.64865 10.1028 1.64865 9.897 1.7181 9.70991C2.45696 7.91812 3.757 6.41428 5.4231 5.42407"
        stroke="currentColor"
        strokeWidth="1.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.6665 1.66675L18.3332 18.3334"
        stroke="currentColor"
        strokeWidth="1.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
