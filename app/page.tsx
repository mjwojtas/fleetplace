import { Suspense } from "react";
import { DriverFlow } from "@/components/driver/DriverFlow";
import { parseLang } from "@/lib/i18n";
import { LangProvider } from "@/lib/LangContext";
import { loadOffers, seedData } from "@/lib/data";

// Driver path (SPEC.md section 2). Offers are validated on the server; invalid ones never reach the page.
export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <Suspense fallback={<main className="flex-1" />}>
      <LocalizedDriverFlow searchParams={searchParams} />
    </Suspense>
  );
}

async function LocalizedDriverFlow({ searchParams }: Pick<PageProps<"/">, "searchParams">) {
  const lang = parseLang((await searchParams).lang);
  const { offers, partners, assumptions } = loadOffers();
  return (
    <LangProvider lang={lang}>
      <DriverFlow
        key={lang}
        offers={offers}
        partners={partners}
        assumptions={assumptions}
        dataDate={seedData.meta.verifiedAt ?? seedData.meta.collectedAt}
      />
    </LangProvider>
  );
}
