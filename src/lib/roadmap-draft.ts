import type { Level, PlanInput } from "./planner";

export const PENDING_ROADMAP_KEY = "dreamstep:pending-roadmap:v1";

export interface PendingRoadmap extends PlanInput {
  action: "ai" | "sample";
}

/** Parse a short-lived, per-tab roadmap draft saved while sign-in is required. */
export function parsePendingRoadmap(raw: string | null): PendingRoadmap | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return null;
    const draft = value as Record<string, unknown>;
    const levels: Level[] = ["Beginner", "Intermediate", "Advanced"];
    if (
      typeof draft.goal !== "string" || draft.goal.trim().length < 4 || draft.goal.length > 200 ||
      typeof draft.months !== "number" || !Number.isInteger(draft.months) || draft.months < 1 || draft.months > 24 ||
      typeof draft.level !== "string" || !levels.includes(draft.level as Level) ||
      typeof draft.minutesPerDay !== "number" || !Number.isInteger(draft.minutesPerDay) || draft.minutesPerDay < 10 || draft.minutesPerDay > 240 ||
      (draft.action !== "ai" && draft.action !== "sample")
    ) return null;
    return {
      goal: draft.goal.trim(),
      months: draft.months,
      level: draft.level as Level,
      minutesPerDay: draft.minutesPerDay,
      action: draft.action,
    };
  } catch {
    return null;
  }
}