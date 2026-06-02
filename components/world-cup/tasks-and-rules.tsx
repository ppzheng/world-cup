"use client";

import { tasks } from "@/lib/world-cup/mock-data";
import type { TaskStatus } from "@/lib/world-cup/types";
import { ApexCard, PrimaryButton, ProgressBar, SectionHeader, SecondaryButton } from "./ui";

const taskStatusLabel: Record<TaskStatus, string> = {
  not_started: "Not Started",
  in_progress: "In Progress",
  claimable: "Claimable",
  completed: "Completed",
};

export function TaskCenter() {
  return (
    <ApexCard>
      <SectionHeader eyebrow="Earn Points" title="Task center" />
      <div className="grid gap-3 lg:grid-cols-2">
        {tasks.map((task) => {
          const percent = (task.progress / task.target) * 100;
          return (
            <div key={task.id} className="rounded-xl border border-apex-line-soft bg-black p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-base font-black text-apex-white">{task.title}</p>
                  <p className="mt-1 text-xs text-apex-muted">{task.description}</p>
                </div>
                <span className="shrink-0 rounded-full bg-apex-yellow/10 px-3 py-1 text-sm font-black text-apex-yellow">
                  +{task.reward} pts
                </span>
              </div>
              <div className="mt-3">
                <div className="mb-2 flex justify-between text-xs text-apex-muted">
                  <span>
                    {task.progress.toLocaleString()} / {task.target.toLocaleString()}
                  </span>
                  <span>{taskStatusLabel[task.status]}</span>
                </div>
                <ProgressBar value={percent} />
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="text-xs font-bold text-apex-muted">
                  Reward Points {task.reward.toLocaleString()}
                </span>
                <TaskAction status={task.status} />
              </div>
            </div>
          );
        })}
      </div>
    </ApexCard>
  );
}

function TaskAction({ status }: { status: TaskStatus }) {
  if (status === "completed") {
    return (
      <span className="rounded-full border border-apex-mint/40 bg-apex-mint/10 px-3 py-2 text-xs font-black text-apex-mint">
        Completed
      </span>
    );
  }

  if (status === "claimable") {
    return <PrimaryButton className="min-w-24">Claim</PrimaryButton>;
  }

  return <SecondaryButton className="min-w-24">Go</SecondaryButton>;
}
