import type { Metadata } from "next";
import { TrackView } from "@/components/common/TrackView";
import { StartGuideView } from "@/components/StartGuideView";
import { START_GUIDE_PL } from "@/lib/startGuide";

export const metadata: Metadata = { title: "Co musisz mieć, żeby zacząć" };

export default function StartGuidePage() {
  return (
    <>
      <TrackView name="start_guide_view" />
      <StartGuideView guide={START_GUIDE_PL} checkedLabel="Stan na" />
    </>
  );
}
