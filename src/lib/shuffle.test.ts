import { describe, expect, it } from "vitest";
import { liveOrder, seededShuffle } from "./shuffle";

describe("seededShuffle", () => {
  it("keeps the same order for the same seed and every item", () => {
    const a = Array.from({ length: 30 }, (_, i) => i);
    expect(seededShuffle(a, "x")).toEqual(seededShuffle(a, "x"));
    expect([...seededShuffle(a, "x")].sort((p, q) => p - q)).toEqual(a);
    expect(seededShuffle(a, "x")).not.toEqual(seededShuffle(a, "y"));
  });
});

describe("liveOrder", () => {
  it("puts jobs from the last 24 hours first", () => {
    const now = Date.parse("2026-12-02T12:00:00Z");
    const old = Array.from({ length: 10 }, (_, i) => ({ id: i, created_at: "2026-11-20T00:00:00Z" }));
    const fresh = { id: 99, created_at: "2026-12-02T10:00:00Z" };
    expect(liveOrder([...old, fresh], now)[0]).toBe(fresh);
  });
});
