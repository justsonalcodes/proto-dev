"use client";

import { KribLogoWhite } from "@/components/ui/KribLogoWhite";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SkillMadeVisibleLogo } from "../ui/SkillMadeVisibleLogo";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-krib-red-dark text-white px-5 sm:px-12 py-12">
      <div className="mx-auto max-w-8xl ">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-20">
          <div className="flex items-start gap-2">
          <KribLogoWhite className="h-16 w-auto shrink-0 md:h-20" />
          <SkillMadeVisibleLogo inverted className="h-16 w-auto shrink-0 md:h-20" />
          </div>
          <div className="grid min-w-0 flex-1 grid-cols-2 gap-8 text-sm sm:grid-cols-3 lg:grid-cols-5">
            {t.footer.columns.map((column) => (
              <div key={column.title} className="flex flex-col items-start text-left">
                <div className="mb-3 text-[20px] font-semibold text-neutral-50">{column.title}</div>
                <ul className="space-y-2 opacity-90 text-base font-medium text-neutral-50">
                  {column.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className=" pt-15  text-center text-base font-medium text-neutral-50 opacity-80">
        {t.footer.copyright}
      </div>
    </footer>
  );
}
