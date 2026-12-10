import { describe, it, expect } from "vitest";
import { BOTSWANA_HISTORY, nationalEventsFor } from "@/data/botswanaHistory";

describe("Botswana national history", () => {
  it("has at least one event in every calendar month", () => {
    for (let month = 1; month <= 12; month++) {
      expect(BOTSWANA_HISTORY.some((e) => e.month === month), `month ${month}`).toBe(true);
    }
  });

  it("records the pula replacing the rand on 23 August 1976", () => {
    const pula = BOTSWANA_HISTORY.find((e) => e.title.includes("pula replaces"));
    expect(pula).toBeDefined();
    expect({ month: pula!.month, day: pula!.day, year: pula!.year }).toEqual({ month: 8, day: 23, year: 1976 });
  });

  it("shows independence day events when asked for 30 September", () => {
    const { today } = nationalEventsFor(new Date(2026, 8, 30));
    expect(today.some((e) => e.title.includes("gains independence"))).toBe(true);
  });

  it("falls back to other events in the month when the day has none", () => {
    const { today, month } = nationalEventsFor(new Date(2026, 11, 10));
    expect(today).toHaveLength(0);
    expect(month.length).toBeGreaterThan(0);
    expect(month.every((e) => e.month === 12)).toBe(true);
  });
});
