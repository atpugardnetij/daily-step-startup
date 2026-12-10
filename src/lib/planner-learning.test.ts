import { describe, expect, it } from "vitest";
import { buildLearningStages, youtubeSearchUrl, type Plan } from "./planner";

const plan: Plan = {
  id: "learn-plan",
  goal: "Learn digital illustration",
  months: 1,
  level: "Beginner",
  minutesPerDay: 30,
  startDate: "2026-01-01",
  targetDate: "2026-01-30",
  createdAt: "",
  source: "sample",
  nextSteps: "",
  milestones: [{
    title: "Month 1: Foundations",
    summary: "Build a confident foundation in illustration.",
    weeks: ["Week 1: Learn shapes", "Week 2: Practice value", "Week 3: Draw from reference", "Week 4: Make a mini-project"],
    resources: ["A beginner drawing course"],
  }],
  tasks: Array.from({ length: 6 }, (_, index) => ({
    id: `task-${index + 1}`,
    date: `2026-01-${String(index + 1).padStart(2, "0")}`,
    title: `Practice illustration task ${index + 1}`,
    minutes: 10 + index,
    done: false,
    month: 0,
    week: Math.floor(index / 2),
  })),
};

describe("Learn & Watch", () => {
  it("creates a YouTube search using the goal, exact task, and stage-specific learning intent", () => {
    const first = new URL(youtubeSearchUrl(plan.goal, plan.tasks[0]?.title ?? "Practice", 0));
    const second = youtubeSearchUrl(plan.goal, "Shade a fruit from a reference", 2);
    const query = first.searchParams.get("search_query") ?? "";

    expect(first.origin).toBe("https://www.youtube.com");
    expect(first.pathname).toBe("/results");
    expect(query).toContain(plan.goal);
    expect(query).toContain(plan.tasks[0]?.title ?? "Practice");
    expect(query).toContain("fundamentals tutorial practical demonstration");
    expect(second).not.toBe(first.toString());
    expect(new URL(second).searchParams.get("search_query")).toContain("professional real-world application");
  });

  it("places every scheduled task in one of three stages and derives time from task estimates", () => {
    const stages = buildLearningStages(plan);

    expect(stages.map((stage) => stage.title)).toEqual(["Beginner Level", "Intermediate Level", "Advanced Level"]);
    expect(stages.map((stage) => stage.tasks.length)).toEqual([2, 2, 2]);
    expect(stages.flatMap((stage) => stage.tasks.map((task) => task.id)).sort()).toEqual(plan.tasks.map((task) => task.id).sort());
    expect(stages.map((stage) => stage.estimatedMinutes)).toEqual([21, 25, 29]);
    expect(stages[0]?.objectives).toContain("Week 1: Learn shapes");
    expect(stages[0]?.resources).toContain("A beginner drawing course");
  });
});