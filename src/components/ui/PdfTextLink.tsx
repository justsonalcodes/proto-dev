"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A responsive PDF download control — file-down icon on small screens,
 * underlined text label on md and up.
 *
 * The PDF is generated entirely in the browser — no server request, no static
 * asset, no third-party dependency. A minimal but spec-valid PDF document is
 * assembled as a string, wrapped in a Blob, and handed to the browser's
 * download mechanism via a temporary <a download> element.
 */

type Props = {
  /** Visible label on md+; also used as the default PDF title. */
  children: ReactNode;
  /** Download file name (must end in `.pdf`). */
  fileName?: string;
  /** Large title rendered at the top of the PDF page. Defaults to `children`. */
  pdfTitle?: string;
  /** Body lines rendered beneath the title. */
  pdfLines?: string[];
  /** On small screens, show the file-down icon instead of the text label. */
  mobileIcon?: boolean;
} & ComponentPropsWithoutRef<"button">;

/** Reduce a React node to its plain-text content (for the default PDF title). */
function nodeToText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeToText).join("");
  return "";
}

/** Escape characters that are special inside a PDF text-showing string. */
function escapePdfString(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

/**
 * Build a valid single-page PDF document and return it as a Blob.
 *
 * Everything is kept ASCII so that JavaScript string lengths equal byte
 * lengths — this keeps the xref offset table correct without a TextEncoder.
 */
function buildPdfBlob(title: string, lines: string[]): Blob {
  // Strip anything outside printable ASCII (keeps offsets byte-accurate).
  const clean = (value: string) => value.replace(/[^\x20-\x7E]/g, "");

  // The page content stream: set font, move to start, then each line via `T*`.
  const stream = [
    "BT",
    "/F1 20 Tf",
    "1 0 0 1 56 770 Tm",
    "22 TL",
    `(${escapePdfString(clean(title))}) Tj`,
    ...lines.map((line) => `T*\n(${escapePdfString(clean(line))}) Tj`),
    "ET",
  ].join("\n");

  const objects: string[] = [];
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = "<< /Type /Pages /Kids [3 0 R] /Count 1 >>";
  objects[3] =
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>";
  objects[4] = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
  objects[5] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";

  // Assemble body, recording the byte offset of each object for the xref table.
  let body = "%PDF-1.4\n";
  const offsets: number[] = [];
  for (let i = 1; i <= 5; i++) {
    offsets[i] = body.length;
    body += `${i} 0 obj\n${objects[i]}\nendobj\n`;
  }

  const xrefOffset = body.length;
  let xref = "xref\n0 6\n0000000000 65535 f \n";
  for (let i = 1; i <= 5; i++) {
    xref += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }

  const trailer = `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([body + xref + trailer], { type: "application/pdf" });
}

/** Trigger a client-side download for a Blob. */
function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function PdfTextLink({
  children,
  fileName = "document.pdf",
  pdfTitle,
  pdfLines = [],
  mobileIcon = true,
  type = "button",
  className = "",
  onClick,
  ...props
}: Props) {
  const label = nodeToText(children);

  const handleClick: ComponentPropsWithoutRef<"button">["onClick"] = (event) => {
    const blob = buildPdfBlob(pdfTitle ?? label, pdfLines);
    downloadBlob(blob, fileName);
    onClick?.(event);
  };

  return (
    <button
      type={type}
      onClick={handleClick}
      className={cn(
        "inline-flex shrink-0   items-center rounded transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krib-red/40",
        mobileIcon
          ? "self-end p-0.5 hover:opacity-70 ml-auto md:ml-0 md:self-auto md:p-0 md:pt-3 md:text-base md:font-normal md:text-krib-red md:underline md:underline-offset-2 md:decoration-2 md:hover:text-krib-red-dark md:hover:opacity-100"
          : "p-0 pt-3 text-base font-normal text-krib-red underline underline-offset-2 decoration-2 hover:text-krib-red-dark",
        className,
      )}
      {...props}
    >
      {mobileIcon ? (
        <div className="flex h-full items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/file-down.svg"
            alt=""
            width={37}
            height={37}
            aria-hidden
            className="mb-1  md:hidden"
          />
          <span className="hidden md:inline">{children}</span>
          {label ? <span className="sr-only md:hidden">{label}</span> : null}
        </div>
      ) : (
        children
      )}
    </button>
  );
}
