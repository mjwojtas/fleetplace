import { describe, expect, it } from "vitest";
import { DICTS, EN, LANGS, parseLang, PL, UK } from "./i18n";

function keysDeep(o: unknown, prefix = ""): string[] {
  if (typeof o !== "object" || o === null || Array.isArray(o)) return [prefix];
  return Object.entries(o).flatMap(([k, v]) => (typeof v === "function" ? [`${prefix}${k}`] : keysDeep(v, `${prefix}${k}.`)));
}

describe("interface languages", () => {
  it("parses ?lang= and falls back to Polish", () => {
    expect(parseLang("uk")).toBe("uk");
    expect(parseLang("en")).toBe("en");
    expect(parseLang("de")).toBe("pl");
    expect(parseLang(undefined)).toBe("pl");
  });

  it("every language has the same keys as Polish", () => {
    const plKeys = keysDeep(PL).sort();
    for (const lang of LANGS) expect(keysDeep(DICTS[lang]).sort(), lang).toEqual(plKeys);
  });

  it("option lists keep the same values in every language", () => {
    for (const d of [UK, EN]) {
      expect(d.cityOptions.map((o) => o.value)).toEqual(PL.cityOptions.map((o) => o.value));
      expect(d.hoursOptions.map((o) => o.value)).toEqual(PL.hoursOptions.map((o) => o.value));
      expect(d.targetOptions.map((o) => o.value)).toEqual(PL.targetOptions.map((o) => o.value));
      expect(d.carOptions.map((o) => o.value)).toEqual(PL.carOptions.map((o) => o.value));
      expect(d.startGuide.items.length).toBe(PL.startGuide.items.length);
    }
  });

  it("translated summary sentences mention the hours and target", () => {
    const a = { city: "krakow", hours: 20, target: 3000, car: "own", priorities: [] } as const;
    expect(UK.summarySentence({ ...a, priorities: [] })).toContain("3000");
    expect(EN.summarySentence({ ...a, priorities: [] })).toContain("20 hours");
  });
});
