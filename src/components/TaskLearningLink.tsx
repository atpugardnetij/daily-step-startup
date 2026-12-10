import { PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { youtubeSearchUrl, type Task } from "@/lib/planner";

export function TaskLearningLink({
  goal,
  task,
  stageIndex,
  className,
}: {
  goal: string;
  task: Task;
  stageIndex: number;
  className?: string;
}) {
  return (
    <Button asChild variant="outline" size="sm" className={className}>
      <a
        href={youtubeSearchUrl(goal, task.title, stageIndex)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Watch and learn about ${task.title} on YouTube`}
      >
        <PlayCircle aria-hidden="true" />
        Watch &amp; Learn
      </a>
    </Button>
  );
}