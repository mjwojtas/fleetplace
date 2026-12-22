import type { Metadata } from "next";
import { Suspense } from "react";
import { TrackView } from "@/components/common/TrackView";
import { StartGuideView } from "@/components/StartGuideView";
import { getDict, parseLang } from "@/lib/i18n";
import { LangProvider } from "@/lib/LangContext";

export const metadata: Metadata = { title: "Co musisz mieć, żeby zacząć" };

export default function StartGuidePage({ searchParams }: PageProps<"/jak-zaczac">) {
  return (
    <Suspense fallback={<main className="flex-1" />}>
      <LocalizedGuide searchParams={searchParams} />
    </Suspense>
  );
}

async function LocalizedGuide({ searchParams }: Pick<PageProps<"/jak-zaczac">, "searchParams">) {
  const lang = parseLang((await searchParams).lang);
  const t = getDict(lang);
  return (
    <LangProvider lang={lang}>
      <TrackView name="start_guide_view" />
      <StartGuideView guide={t.startGuide} checkedLabel={t.ui.checkedOn} />
    </LangProvider>
  );
}
