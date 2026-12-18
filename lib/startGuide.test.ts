import { describe, expect, it } from "vitest";
import { START_GUIDE_PL } from "./startGuide";

describe("start guide", () => {
  it("every item has at least one https source", () => {
    expect(START_GUIDE_PL.items.length).toBeGreaterThan(0);
    for (const item of START_GUIDE_PL.items) {
      expect(item.sources.length, item.title).toBeGreaterThan(0);
      for (const s of item.sources) expect(s.url, item.title).toMatch(/^https:\/\//);
    }
    expect(START_GUIDE_PL.costsSource.url).toMatch(/^https:\/\//);
  });

  it("states the date it was checked and that it is not legal advice", () => {
    expect(START_GUIDE_PL.checkedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(START_GUIDE_PL.footer).toContain("nie porada prawna");
  });
});
