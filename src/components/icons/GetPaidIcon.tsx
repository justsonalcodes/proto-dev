import type { IconProps } from "./types";

/** Clock with check — stroke style, inherits currentColor. */
export function GetPaidIcon({ className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 28C22.6274 28 28 22.6274 28 16C28 9.37258 22.6274 4 16 4C9.37258 4 4 9.37258 4 16C4 22.6274 9.37258 28 16 28Z" />
      <path d="M36.1797 20.74C38.0703 21.4448 39.7527 22.6151 41.0712 24.1424C42.3897 25.6697 43.3018 27.5049 43.7232 29.4781C44.1445 31.4514 44.0615 33.499 43.4818 35.4317C42.9021 37.3643 41.8444 39.1196 40.4065 40.5352C38.9687 41.9508 37.1971 42.981 35.2557 43.5304C33.3142 44.0799 31.2655 44.131 29.2991 43.6789C27.3326 43.2268 25.5119 42.2862 24.0053 40.944C22.4988 39.6018 21.355 37.9014 20.6797 36" />
      <path
        d="M14 12H16V20"
        strokeWidth="2"
      />
      <path
        d="M33.4197 27.76L34.8197 29.18L29.1797 34.82"
        strokeWidth="2"
      />
    </svg>
  );
}
