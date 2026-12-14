import { describe, expect, it } from "vitest";
import { parsePendingRoadmap } from "./roadmap-draft";

describe("parsePendingRoadmap", () => {
  it("preserves the form answers and generation action across sign-in", () => {
    expect(parsePendingRoadmap(JSON.stringify({
      goal: "Learn conversational Spanish",
      months: 6,
      level: "Intermediate",
      minutesPerDay: 45,
      action: "ai",
    }))).toEqual({
      goal: "Learn conversational Spanish",
      months: 6,
      level: "Intermediate",
      minutesPerDay: 45,
      action: "ai",
    });
  });

  it("rejects malformed or out-of-range drafts instead of generating from them", () => {
    expect(parsePendingRoadmap("not-json")).toBeNull();
    expect(parsePendingRoadmap(JSON.stringify({ goal: "Run", months: 25, level: "Beginner", minutesPerDay: 30, action: "ai" }))).toBeNull();
  });
});