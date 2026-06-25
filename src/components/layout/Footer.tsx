"use client";

import { KribLogoWhite } from "@/components/ui/KribLogoWhite";
import { SkillMadeVisibleLogo } from "@/components/ui/SkillMadeVisibleLogo";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-krib-red text-white">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-10 flex flex-wrap items-center gap-5">
          <KribLogoWhite className="h-20 w-auto" />
          <SkillMadeVisibleLogo inverted className="h-20 w-auto" />
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm md:grid-cols-5">
          {t.footer.columns.map((column) => (
            <div key={column.title}>
              <div className="mb-3 font-semibold">{column.title}</div>
              <ul className="space-y-2 opacity-90">
                {column.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/15 py-5 text-center text-xs opacity-80">
        {t.footer.copyright}
      </div>
    </footer>
  );
}
