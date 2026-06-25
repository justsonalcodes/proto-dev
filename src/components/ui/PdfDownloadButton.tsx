import { FileDownloadIcon } from "@/components/icons";
import type { ComponentPropsWithoutRef } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md";
} & ComponentPropsWithoutRef<"button">;

const sizeClasses = {
  sm: "gap-2 px-5 py-3 text-sm",
  md: "gap-4 px-6 py-3 text-base",
} as const;

export function PdfDownloadButton({
  children,
  className = "",
  size = "md",
  type = "button",
  ...props
}: Props) {
  return (
    <button
      type={type}
      className={`btn-red inline-flex items-center rounded-lg font-semibold ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
      <FileDownloadIcon className="h-5 w-5 shrink-0" />
    </button>
  );
}
