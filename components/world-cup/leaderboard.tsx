import { leaderboard, user } from "@/lib/world-cup/mock-data";
import type { SurvivalStatus } from "@/lib/world-cup/types";
import { ApexCard, SectionHeader } from "./ui";
import { TaskCenter } from "./tasks-and-rules";

export function PointsGrowthLoop() {
  return (
    <section className="grid gap-4 xl:grid-cols-[0.6fr_0.4fr]">
      <TaskCenter />
      <Leaderboard />
    </section>
  );
}

export function Leaderboard() {
  return (
    <ApexCard className="flex min-h-full flex-col">
      <SectionHeader
        eyebrow="Points Growth Loop"
        title="Leaderboard"
        action={
          <span className="hidden text-xs font-bold text-apex-muted md:block">
            Complete tasks → earn points → improve rank
          </span>
        }
      />

      <div className="sticky top-3 z-10 mb-3 rounded-xl border border-apex-yellow/40 bg-black/95 p-3 shadow-apex-active backdrop-blur">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-[1fr_auto_auto] md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-apex-yellow-soft">
              My Rank
            </p>
            <p className="mt-1 text-lg font-black text-apex-white">
              #{user.rank} · Top {user.percentile}%
            </p>
          </div>
          <div className="text-left md:text-right">
            <p className="text-xs text-apex-muted">Current Points</p>
            <p className="mt-1 text-lg font-black text-apex-yellow">
              {user.points.toLocaleString()}
            </p>
          </div>
          <div className="col-span-2 text-left md:col-span-1 md:text-right">
            <p className="text-xs text-apex-muted">Survival Buffer</p>
            <p className="mt-1 text-sm font-black text-apex-white">
              Safe by {user.safetyMargin} pts
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-apex-line-soft bg-black">
        <div className="grid grid-cols-[3rem_1fr_5.5rem_4.5rem] border-b border-apex-line-soft px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] text-apex-muted md:grid-cols-[3rem_1fr_6rem_5rem_5.5rem]">
          <span>Rank</span>
          <span>Wallet</span>
          <span className="text-right">Points</span>
          <span className="text-right">Streak</span>
          <span className="hidden text-right md:block">Status</span>
        </div>

        <div className="max-h-[520px] overflow-y-auto">
          {leaderboard.map((entry) => (
            <div
              key={`${entry.rank}-${entry.address}`}
              className={`grid min-h-11 grid-cols-[3rem_1fr_5.5rem_4.5rem] items-center border-b border-apex-line-soft px-3 py-2 text-sm last:border-b-0 md:grid-cols-[3rem_1fr_6rem_5rem_5.5rem] ${
                entry.isCurrentUser ? "bg-apex-yellow/10" : "bg-black"
              }`}
            >
              <span
                className={`font-black ${
                  entry.rank <= 3 ? "text-apex-yellow" : "text-apex-muted"
                }`}
              >
                #{entry.rank}
              </span>
              <div className="min-w-0">
                <p className="truncate font-bold text-apex-white">{entry.address}</p>
                <p className="text-[11px] text-apex-muted">
                  {entry.wins} wins · {entry.projectedShare} projected
                </p>
              </div>
              <span className="text-right font-black tabular-nums text-apex-yellow">
                {entry.points.toLocaleString()}
              </span>
              <span className="text-right font-bold text-apex-white">
                {entry.streak}
              </span>
              <span className="hidden justify-self-end md:block">
                <CompactStatus status={entry.survivalStatus} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </ApexCard>
  );
}

function CompactStatus({ status }: { status: SurvivalStatus }) {
  const tone: Record<SurvivalStatus, string> = {
    alive_safe: "bg-apex-mint/10 text-apex-mint",
    at_risk: "bg-apex-yellow/10 text-apex-yellow",
    eliminated: "bg-apex-danger/10 text-apex-danger",
  };

  const label: Record<SurvivalStatus, string> = {
    alive_safe: "Alive",
    at_risk: "Danger",
    eliminated: "Out",
  };

  return (
    <span className={`rounded-full px-2 py-1 text-[10px] font-black ${tone[status]}`}>
      {label[status]}
    </span>
  );
}
