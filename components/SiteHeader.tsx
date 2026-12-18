"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { getDict, LANG_NAMES, LANG_SHORT, LANGS, parseLang } from "@/lib/i18n";
import { SITE_NAME } from "@/lib/site";

/** Header with the start-guide link and the language switcher; keeps ?lang= on every link. */
export function SiteHeader() {
  const pathname = usePathname();
  const lang = parseLang(useSearchParams().get("lang"));
  const t = getDict(lang);
  const withLang = (path: string, l = lang) => (l === "pl" ? path : `${path}?lang=${l}`);

  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link href={withLang("/")} className="text-lg font-semibold tracking-tight">
          {SITE_NAME}
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          <Link href={withLang("/jak-zaczac")} className="hover:underline">
            {t.ui.navStartGuide}
          </Link>
          <span className="flex gap-1" role="group" aria-label={t.ui.language}>
            {LANGS.map((l) => (
              <Link
                key={l}
                href={withLang(pathname, l)}
                hrefLang={l}
                lang={l}
                title={LANG_NAMES[l]}
                aria-current={l === lang ? "true" : undefined}
                className={[
                  "rounded px-1.5 py-0.5 text-xs",
                  l === lang ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "hover:underline",
                ].join(" ")}
              >
                {LANG_SHORT[l]}
              </Link>
            ))}
          </span>
        </nav>
      </div>
    </header>
  );
}
