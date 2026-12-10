import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ChevronDown, Flag } from "lucide-react";
import { store, useStore } from "@/lib/store";
import { format } from "date-fns";
import { buildLearningStages } from "@/lib/planner";
import { TaskLearningLink } from "@/components/TaskLearningLink";

export const Route = createFileRoute("/roadmap")({
  head: () => ({
    meta: [
      { title: "Your Roadmap — DreamStep" },
      { name: "description", content: "Monthly milestones, weekly objectives and daily tasks for your dream." },
      { property: "og:title", content: "Your Roadmap — DreamStep" },
      { property: "og:description", content: "See the step-by-step plan for your dream." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  staticData: { sitemap: false },
  component: Roadmap,
});

export function SourceBadge({ source }: { source: "sample" | "ai" }) {
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${source === "ai" ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}`}>{source === "ai" ? "AI-generated plan" : "Sample plan"}</span>;
}

export function EmptyState({ title = "No goal yet" }: { title?: string }) {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-muted-foreground">Start by telling us your dream — we'll build the plan.</p>
      <Link to="/new" className="btn btn-primary mt-6">Start Your Journey <ArrowRight className="h-4 w-4" /></Link>
    </div>
  );
}

function Roadmap() {
  const { active: p } = useStore();
  if (!p) return <EmptyState />;
  const stages = buildLearningStages(p);
  const activeStage = stages.find((stage) => stage.tasks.some((task) => !task.done)) ?? stages[0];
  const activeStageIndex = activeStage?.index ?? 0;
  const activeMonth = activeStage?.tasks.find((task) => !task.done)?.month ?? activeStage?.tasks[0]?.month;
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <SourceBadge source={p.source} />
      <h1 className="mt-3 text-3xl font-bold md:text-4xl">{p.goal}</h1>
      <p className="mt-2 text-muted-foreground">{p.level} · {p.minutesPerDay} min/day · Target {format(new Date(p.targetDate), "d MMM yyyy")}</p>
      <div className="card mt-6 border-primary/30 bg-primary-soft p-5">
        <h2 className="font-semibold">Your next steps</h2>
        <p className="mt-1 text-sm text-muted-foreground">{p.nextSteps}</p>
        <Link to="/dashboard" className="btn btn-primary mt-4">Go to today's tasks <ArrowRight className="h-4 w-4" /></Link>
      </div>
      <div className="mt-10 space-y-4">
        {stages.map((stage) => {
          const months = [...new Set(stage.tasks.map((task) => task.month))].sort((a, b) => a - b);
          return (
            <details key={stage.index} open={stage.index === activeStageIndex} className="overflow-hidden rounded-lg border bg-card">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase text-primary"><Flag className="h-3.5 w-3.5" /> Stage {stage.index + 1}</p>
                  <h2 className="mt-1 text-xl font-bold">{stage.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{stage.description}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3 text-right text-xs text-muted-foreground">
                  <span>{stage.tasks.length} tasks<br />{formatDuration(stage.estimatedMinutes)}</span>
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                </div>
              </summary>
              <div className="space-y-6 border-t p-5">
                <section>
                  <h3 className="flex items-center gap-2 font-semibold"><BookOpen className="h-4 w-4 text-primary" /> Learning objectives</h3>
                  {stage.objectives.length > 0 && <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">{stage.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>}
                </section>
                <section>
                  <h3 className="font-semibold">Estimated time</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{formatDuration(stage.estimatedMinutes)} across {stage.tasks.length} scheduled tasks.</p>
                </section>
                <section>
                  <h3 className="font-semibold">Learning resources</h3>
                  {stage.resources.length > 0 && <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">{stage.resources.map((resource) => <li key={resource}>{resource}</li>)}</ul>}
                </section>
                <section>
                  <h3 className="font-semibold">Step-by-step tasks</h3>
                  <div className="mt-3 space-y-2">
                    {months.map((month) => {
                      const monthTasks = stage.tasks.filter((task) => task.month === month);
                      const monthMinutes = monthTasks.reduce((total, task) => total + task.minutes, 0);
                      return (
                        <details key={month} open={stage.index === activeStageIndex && month === activeMonth} className="rounded-lg border px-4">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
                            <span>{p.milestones[month]?.title ?? `Month ${month + 1}`}</span>
                            <span className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground"><span>{monthTasks.length} tasks · {formatDuration(monthMinutes)}</span><ChevronDown className="h-4 w-4" /></span>
                          </summary>
                          <ul className="divide-y border-t">
                            {monthTasks.map((task) => (
                              <li key={task.id} className="grid gap-3 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                                <label className="flex min-w-0 cursor-pointer items-start gap-3">
                                  <input type="checkbox" checked={task.done} onChange={() => store.toggleTask(p.id, task.id)} aria-label={`${task.done ? "Mark incomplete" : "Complete"}: ${task.title}`} className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-primary)]" />
                                  <span className="min-w-0">
                                    <span className="flex flex-wrap gap-x-3 text-xs text-muted-foreground"><span>{format(new Date(`${task.date}T00:00:00`), "d MMM yyyy")}</span><span>{task.minutes} min</span></span>
                                    <span className={`mt-1 block break-words text-sm ${task.done ? "text-muted-foreground line-through" : ""}`}>{task.title}</span>
                                  </span>
                                </label>
                                <TaskLearningLink goal={p.goal} task={task} stageIndex={stage.index} className="w-full sm:w-auto" />
                              </li>
                            ))}
                          </ul>
                        </details>
                      );
                    })}
                  </div>
                </section>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (hours === 0) return `${minutes} min`;
  return remainingMinutes === 0 ? `${hours} hr` : `${hours} hr ${remainingMinutes} min`;
}
