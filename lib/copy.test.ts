import { describe, expect, it } from "vitest";
import { contractTermRows } from "./copy";

describe("contractTermRows", () => {
  it("says plainly when a term is missing from the source", () => {
    const rows = contractTermRows({ carType: "own", deposit: null, noticeWeeks: null, exitPenalty: null });
    expect(rows.every((r) => r.unknown && r.value === "brak danych w źródle")).toBe(true);
  });

  it("formats known terms", () => {
    const rows = contractTermRows({ carType: "rental", deposit: 0, noticeWeeks: 1, exitPenalty: false });
    expect(rows.map((r) => r.value)).toEqual(["bez kaucji", "1 tydzień", "bez kary"]);
  });
});
