"use client";

import { useState } from "react";
import { activity, user } from "@/lib/world-cup/mock-data";
import { ApexCard, ProgressBar, StatusBadge } from "./ui";

type DashboardTab = "rules" | "schedule";

const dashboardRules = [
  {
    title: "Earn Points",
    description: "Complete campaign tasks, prediction volume, streak missions, and invite actions.",
  },
  {
    title: "Predict Matches",
    description: "Use points to submit one prediction per match before the market locks.",
  },
  {
    title: "Single Settlement",
    description: "Correct predictions settle once and return points according to the result pool.",
  },
  {
    title: "Win Streak Rewards",
    description: "Consecutive correct predictions unlock bonus points and ranking momentum.",
  },
  {
    title: "Survival Elimination",
    description: "Stay above the active ranking threshold to remain eligible for the final pool.",
  },
];

const timeline = [
  { name: "Group Stage", date: "Jun 11-27", status: "current" },
  { name: "Round of 16", date: "Jun 29-Jul 04", status: "locked" },
  { name: "Quarter Final", date: "Jul 05-08", status: "locked" },
  { name: "Semi Final", date: "Jul 15-16", status: "locked" },
  { name: "Third Place", date: "Jul 18", status: "locked" },
  { name: "Final", date: "Jul 20", status: "locked" },
];

export function CampaignDashboard() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("rules");

  return (
    <ApexCard className="p-4 md:p-5">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={user.survivalStatus} />
          <DashboardPill label="Rank" value={`#${user.rank}`} />
          <DashboardPill label="Points" value={user.points.toLocaleString()} accent />
          <DashboardPill label="Streak" value={`${user.streak} Win Streak`} />
          <DashboardPill label="Stage" value={activity.currentStage} />
        </div>

        <div className="grid gap-3 rounded-xl border border-apex-line-soft bg-black p-4 lg:grid-cols-[1fr_1.35fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-apex-yellow-soft">
              Campaign Dashboard
            </p>
            <div className="mt-2 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-apex-white">
                  {activity.currentStage}
                </h2>
                <p className="mt-1 text-xs text-apex-muted">
                  53 / 72 Matches
                </p>
              </div>
              <p className="text-right text-xs font-bold text-apex-muted">
                Next Cut
                <span className="block text-lg font-black text-apex-yellow">Top 90%</span>
              </p>
            </div>
            <div className="mt-4">
              <ProgressBar value={74} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            <CompactMetric label="Alive Users" value={activity.aliveUsers.toLocaleString()} />
            <CompactMetric label="Participants" value={activity.participants.toLocaleString()} />
            <CompactMetric
              label="Final Pool"
              value={activity.finalPrizePool.toLocaleString()}
              helper="Points"
              accent
            />
            <CompactMetric label="Threshold" value="Top 90%" helper="Current survival" />
          </div>
        </div>

        <div className="rounded-xl border border-apex-line-soft bg-black p-3">
          <div className="mb-3 grid rounded-xl border border-apex-line bg-apex-panel p-1 sm:inline-grid sm:grid-cols-2">
            <button
              onClick={() => setActiveTab("rules")}
              className={`rounded-lg px-4 py-2 text-sm font-black transition ${
                activeTab === "rules"
                  ? "bg-apex-yellow text-black"
                  : "text-apex-muted hover:text-apex-white"
              }`}
            >
              Activity Rules
            </button>
            <button
              onClick={() => setActiveTab("schedule")}
              className={`rounded-lg px-4 py-2 text-sm font-black transition ${
                activeTab === "schedule"
                  ? "bg-apex-yellow text-black"
                  : "text-apex-muted hover:text-apex-white"
              }`}
            >
              Schedule Overview
            </button>
          </div>

          {activeTab === "rules" ? <RulesPanel /> : <TimelinePanel />}
        </div>
      </div>
    </ApexCard>
  );
}

function DashboardPill({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-full border border-apex-line bg-black px-3 py-2">
      <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-apex-muted">
        {label}
      </span>
      <span
        className={`ml-2 text-xs font-black md:text-sm ${
          accent ? "text-apex-yellow" : "text-apex-white"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function CompactMetric({
  label,
  value,
  helper,
  accent = false,
}: {
  label: string;
  value: string;
  helper?: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-xl border border-apex-line bg-apex-panel p-3">
      <p className="text-xs font-medium text-apex-muted">{label}</p>
      <p
        className={`mt-1 text-lg font-black tabular-nums md:text-xl ${
          accent ? "text-apex-yellow" : "text-apex-white"
        }`}
      >
        {value}
      </p>
      {helper ? <p className="mt-1 text-xs text-apex-muted">{helper}</p> : null}
    </div>
  );
}

function RulesPanel() {
  return (
    <div className="grid gap-2 md:grid-cols-5">
      {dashboardRules.map((rule, index) => (
        <div key={rule.title} className="rounded-xl border border-apex-line bg-apex-panel p-3">
          <p className="text-xs font-black text-apex-yellow">
            {index + 1}. {rule.title}
          </p>
          <p className="mt-2 text-xs leading-5 text-apex-muted">{rule.description}</p>
        </div>
      ))}
    </div>
  );
}

function TimelinePanel() {
  return (
    <div className="grid gap-2 md:grid-cols-6">
      {timeline.map((stage, index) => {
        const current = stage.status === "current";
        return (
          <div
            key={stage.name}
            className={`relative rounded-xl border p-3 ${
              current
                ? "border-apex-yellow bg-apex-yellow/10"
                : "border-apex-line bg-apex-panel"
            }`}
          >
            <div className="mb-3 flex items-center gap-2">
              <span
                className={`grid size-6 place-items-center rounded-full text-xs font-black ${
                  current ? "bg-apex-yellow text-black" : "bg-black text-apex-muted"
                }`}
              >
                {index + 1}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-apex-muted">
                {stage.status}
              </span>
            </div>
            <p className="text-sm font-black text-apex-white">{stage.name}</p>
            <p className="mt-1 text-xs text-apex-muted">{stage.date}</p>
          </div>
        );
      })}
    </div>
  );
}
