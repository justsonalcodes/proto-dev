import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Kanit } from "next/font/google";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import "./globals.css";

// Thai display font. Applied app-wide via the `html[lang="th"]` override in
// globals.css (LanguageProvider flips <html lang> on locale change).
const kanit = Kanit({
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-kanit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "krib — Skill Made Visible",
  description:
    "Find trusted Helpers with visible skills, clear job terms, and real work profiles so hiring feels less like a gamble.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${kanit.variable}`}>
      <body className="font-sans bg-white text-stone-800 antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
