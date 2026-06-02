"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, ChevronDown, Flame, X } from "lucide-react";
import type { MatchMarket, PredictionChoice } from "@/lib/world-cup/types";
import { ApexCard, PrimaryButton, SectionHeader, SecondaryButton } from "./ui";

export function PredictionMarket({
  matches,
  selectedMatch,
  selectedChoice,
  onMatchChange,
  onChoiceChange,
  userPoints,
}: {
  matches: MatchMarket[];
  selectedMatch: MatchMarket;
  selectedChoice: PredictionChoice;
  onMatchChange: (matchId: string) => void;
  onChoiceChange: (choice: PredictionChoice) => void;
  userPoints: number;
}) {
  const [pendingChoice, setPendingChoice] = useState<PredictionChoice | null>(null);
  const [selectorOpen, setSelectorOpen] = useState(false);
  const selectorRef = useRef<HTMLDivElement>(null);

  const openPredictionConfirm = (choice: PredictionChoice) => {
    onChoiceChange(choice);
    setPendingChoice(choice);
  };

  useEffect(() => {
    function closeOnOutsideClick(event: MouseEvent) {
      if (!selectorRef.current?.contains(event.target as Node)) {
        setSelectorOpen(false);
      }
    }

    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, []);

  return (
    <ApexCard className="border-apex-yellow/30 bg-black">
      <SectionHeader
        eyebrow="Prediction Market"
        title="Match probability market"
        action={
          <span className="hidden rounded-full border border-apex-line bg-apex-panel px-3 py-2 text-xs font-bold text-apex-muted md:inline-flex">
            Market Price = Required Points
          </span>
        }
      />

      <div className="mb-4 space-y-3">
        <div className="max-w-full md:max-w-[420px]">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-apex-muted">
            SELECT MATCH
          </p>
          <div ref={selectorRef} className="relative">
            <button
              type="button"
              onClick={() => setSelectorOpen((open) => !open)}
              className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border bg-apex-panel-soft px-4 text-left text-sm font-black text-apex-white shadow-apex-panel outline-none transition hover:border-apex-yellow/70 focus:border-apex-yellow focus:ring-2 focus:ring-apex-yellow/20 ${
                selectorOpen ? "border-apex-yellow" : "border-apex-line"
              }`}
              aria-haspopup="listbox"
              aria-expanded={selectorOpen}
            >
              <span className="truncate">{formatMatchLabel(selectedMatch)}</span>
              <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-apex-yellow/30 bg-black text-apex-yellow">
                <ChevronDown
                  size={17}
                  className={`transition ${selectorOpen ? "rotate-180" : ""}`}
                />
              </span>
            </button>

            {selectorOpen ? (
              <div
                role="listbox"
                className="absolute left-0 top-[calc(100%+8px)] z-30 w-full overflow-hidden rounded-xl border border-apex-line bg-apex-panel shadow-apex-panel"
              >
                {matches.map((match) => {
                  const active = selectedMatch.id === match.id;
                  return (
                    <button
                      key={match.id}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        onMatchChange(match.id);
                        setSelectorOpen(false);
                      }}
                      className={`flex min-h-11 w-full items-center justify-between gap-3 border-b border-apex-line-soft px-4 text-left text-sm font-bold transition last:border-b-0 ${
                        active
                          ? "bg-apex-yellow/10 text-apex-yellow"
                          : "text-apex-white hover:bg-black hover:text-apex-yellow"
                      }`}
                    >
                      <span className="truncate">{formatMatchLabel(match)}</span>
                      {active ? (
                        <span className="rounded-full bg-apex-yellow px-2 py-1 text-[10px] font-black text-black">
                          Active
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {matches.map((match) => {
            const active = selectedMatch.id === match.id;
            return (
              <button
                key={match.id}
                onClick={() => {
                  onMatchChange(match.id);
                  onChoiceChange("home");
                }}
                className={`min-w-[180px] rounded-xl border p-3 text-left transition sm:min-w-0 sm:flex-1 ${
                  active
                    ? "border-apex-yellow bg-apex-yellow/10"
                    : "border-apex-line bg-apex-panel hover:border-apex-yellow/60 hover:bg-apex-panel-soft"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-black text-apex-white">
                    {match.homeTeam.code} vs {match.awayTeam.code}
                  </p>
                  <MatchStatusBadge status={match.status} active={active} />
                </div>
                <p className="mt-2 text-xs text-apex-muted">
                  Starts in {match.countdown}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-3xl border border-apex-line bg-black p-4 md:p-6">
        <MatchHeader match={selectedMatch} />
        <CountdownRow match={selectedMatch} />
        <ProbabilityChart match={selectedMatch} />

        <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-lg font-black text-apex-white">
              {selectedMatch.poolPoints.toLocaleString()} pts Pool
            </p>
            <p className="mt-1 text-xs text-apex-muted">
              Balance {userPoints.toLocaleString()} pts · One prediction per match
            </p>
          </div>
          <div className="flex gap-2">
            {["1H", "6H", "1D", "1W", "MAX"].map((range) => (
              <span
                key={range}
                className={`rounded-md px-3 py-2 text-xs font-bold ${
                  range === "1D"
                    ? "bg-apex-yellow text-black"
                    : "bg-apex-panel-soft text-apex-muted"
                }`}
              >
                {range}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <PredictionButton
            label={`主场 · ${selectedMatch.homeTeam.name}`}
            active={selectedChoice === "home"}
            points={selectedMatch.requiredPoints.home}
            probability={selectedMatch.probabilities.home}
            tone="home"
            onClick={() => openPredictionConfirm("home")}
          />
          <PredictionButton
            label="平局"
            active={selectedChoice === "draw"}
            points={selectedMatch.requiredPoints.draw}
            probability={selectedMatch.probabilities.draw}
            tone="draw"
            onClick={() => openPredictionConfirm("draw")}
          />
          <PredictionButton
            label={`客场 · ${selectedMatch.awayTeam.name}`}
            active={selectedChoice === "away"}
            points={selectedMatch.requiredPoints.away}
            probability={selectedMatch.probabilities.away}
            tone="away"
            onClick={() => openPredictionConfirm("away")}
          />
        </div>
      </div>

      {pendingChoice ? (
        <PredictionConfirmModal
          choice={pendingChoice}
          match={selectedMatch}
          points={selectedMatch.requiredPoints[pendingChoice]}
          probability={selectedMatch.probabilities[pendingChoice]}
          userPoints={userPoints}
          onCancel={() => setPendingChoice(null)}
          onConfirm={() => setPendingChoice(null)}
        />
      ) : null}
    </ApexCard>
  );
}

function formatMatchLabel(match: MatchMarket) {
  return `${match.stage} · ${match.homeTeam.name} vs ${match.awayTeam.name}`;
}

function MatchStatusBadge({
  status,
  active,
}: {
  status: MatchMarket["status"];
  active: boolean;
}) {
  const label = {
    upcoming: "Upcoming",
    trading: "Trading",
    locked: "Locked",
    settling: "Settling",
    settled: "Settled",
  }[status];

  return (
    <span
      className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-black ${
        active
          ? "bg-apex-yellow text-black"
          : "bg-apex-panel-soft text-apex-yellow"
      }`}
    >
      {label}
    </span>
  );
}

function MatchHeader({ match }: { match: MatchMarket }) {
  return (
    <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-center">
      <TeamBlock team={match.homeTeam} side="home" />
      <div className="text-center">
        <p className="text-4xl font-black tabular-nums text-apex-white">
          {match.score}
        </p>
        <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-pink-500">
          {match.status === "trading" ? "LIVE" : match.status}
        </p>
      </div>
      <TeamBlock team={match.awayTeam} side="away" />
    </div>
  );
}

function TeamBlock({
  team,
  side,
}: {
  team: MatchMarket["homeTeam"];
  side: "home" | "away";
}) {
  const sideClass =
    side === "home"
      ? "from-sky-950/60 to-sky-500/20 md:rounded-r-full"
      : "from-red-950/60 to-red-500/20 md:flex-row-reverse md:rounded-l-full md:text-right";
  return (
    <div
      className={`flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-r p-4 ${sideClass}`}
    >
      <div>
        <p className="text-xs font-bold text-apex-muted">{team.code}</p>
        <p className="mt-1 text-xl font-black text-apex-white">{team.name}</p>
      </div>
      <span className="grid size-16 place-items-center rounded-full border border-apex-white/15 bg-apex-panel text-lg font-black text-apex-yellow">
        {team.code}
      </span>
    </div>
  );
}

function CountdownRow({ match }: { match: MatchMarket }) {
  const parts = match.countdown.includes(":")
    ? match.countdown.split(":")
    : ["--", "--", "--"];
  return (
    <div className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-apex-line bg-black px-4 py-4">
      <p className="text-base font-black text-apex-white">Cutdown</p>
      <div className="flex items-center gap-2">
        {["H", "M", "S"].map((label, index) => (
          <div key={label} className="flex items-center gap-2">
            <span className="rounded-md border border-apex-line bg-apex-panel px-3 py-2 text-xl font-black tabular-nums text-apex-gold">
              {parts[index] ?? "--"}
            </span>
            <span className="text-sm text-apex-muted">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProbabilityChart({ match }: { match: MatchMarket }) {
  return (
    <div className="mt-6">
      <svg viewBox="0 0 900 340" className="h-[300px] w-full overflow-visible">
        {[0, 20, 40, 60, 80, 100].map((tick) => {
          const y = 300 - tick * 2.6;
          return (
            <g key={tick}>
              <line x1="26" x2="835" y1={y} y2={y} stroke="#1F2024" strokeDasharray="6 6" />
              <text x="850" y={y + 5} fill="#7E8087" fontSize="14">
                {tick}%
              </text>
            </g>
          );
        })}
        <Polyline values={match.history.home} color="#6CB7FF" />
        <Polyline values={match.history.draw} color="#FFDD3D" />
        <Polyline values={match.history.away} color="#6F8CFF" />
        {match.history.labels.map((label, index) => (
          <text key={label} x={60 + index * 230} y="330" fill="#7E8087" fontSize="14">
            {label}
          </text>
        ))}
      </svg>
      <div className="grid gap-2 text-xs text-apex-muted sm:grid-cols-3">
        <Legend color="#6CB7FF" label={`Home ${match.probabilities.home}%`} />
        <Legend color="#FFDD3D" label={`Draw ${match.probabilities.draw}%`} />
        <Legend color="#6F8CFF" label={`Away ${match.probabilities.away}%`} />
      </div>
    </div>
  );
}

function Polyline({ values, color }: { values: number[]; color: string }) {
  const points = values
    .map((value, index) => `${60 + index * 230},${300 - value * 2.6}`)
    .join(" ");
  const last = values[values.length - 1] ?? 0;
  const lastX = 60 + (values.length - 1) * 230;
  const lastY = 300 - last * 2.6;
  return (
    <g>
      <polyline points={points} fill="none" stroke={color} strokeWidth="3" />
      <circle cx={lastX} cy={lastY} r="7" fill={color} stroke="#101113" strokeWidth="4" />
    </g>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="size-2 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  );
}

function PredictionButton({
  label,
  active,
  points,
  probability,
  tone,
  onClick,
}: {
  label: string;
  active: boolean;
  points: number;
  probability: number;
  tone: "home" | "draw" | "away";
  onClick: () => void;
}) {
  const toneClass = {
    home: "border-emerald-400 bg-emerald-500/15 text-emerald-100",
    draw: "border-apex-yellow bg-apex-yellow/15 text-apex-yellow",
    away: "border-red-400 bg-red-500/15 text-red-100",
  }[tone];

  return (
    <button
      onClick={onClick}
      className={`min-h-20 rounded-full border px-5 text-left transition ${
        active ? `${toneClass} shadow-apex-active` : "border-apex-line bg-apex-panel text-apex-white"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-base font-black">{label}</span>
        <span className="text-sm font-black">{probability}%</span>
      </div>
      <p className="mt-1 text-sm font-bold opacity-80">
        预计消耗 {points} Prediction Points
      </p>
    </button>
  );
}

function PredictionConfirmModal({
  choice,
  match,
  points,
  probability,
  userPoints,
  onCancel,
  onConfirm,
}: {
  choice: PredictionChoice;
  match: MatchMarket;
  points: number;
  probability: number;
  userPoints: number;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const title = getPredictionTitle(match, choice);
  const canAfford = userPoints >= points;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prediction-confirm-title"
    >
      <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-apex-yellow/70 bg-black shadow-[0_0_80px_rgba(255,221,61,0.16)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_12%,rgba(255,221,61,0.18),transparent_34%),linear-gradient(105deg,rgba(255,221,61,0.08),transparent_45%)]" />
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-40">
          <div className="absolute right-8 top-12 size-40 rounded-full border border-apex-yellow/20" />
          <div className="absolute right-20 top-24 size-24 rounded-full border border-apex-yellow/30 bg-apex-yellow/5" />
          <div className="absolute bottom-8 right-12 h-32 w-24 rounded-t-full border border-apex-yellow/20" />
        </div>

        <button
          onClick={onCancel}
          className="absolute right-5 top-5 z-10 grid size-10 place-items-center rounded-full border border-apex-yellow/30 text-apex-yellow transition hover:bg-apex-yellow hover:text-black"
          aria-label="Close prediction confirmation"
        >
          <X size={24} strokeWidth={2.5} />
        </button>

        <div className="relative z-10 p-5 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-apex-yellow/15 text-apex-yellow">
              <Flame size={24} fill="currentColor" />
            </span>
            <h3
              id="prediction-confirm-title"
              className="text-2xl font-black text-apex-yellow sm:text-4xl"
            >
              预测确认
            </h3>
          </div>

          <div className="mt-7 grid gap-4 text-lg font-black sm:text-2xl">
            <InfoRow label="预测标题" value={title} />
            <InfoRow
              label="市场概率"
              value={`${probability}%`}
              valueClassName="text-apex-yellow"
            />
            <InfoRow
              label="预计使用积分"
              value={`${points.toLocaleString()} Prediction Points`}
              valueClassName={canAfford ? "text-apex-yellow" : "text-red-300"}
            />
          </div>

          <div className="mt-7 flex gap-3 rounded-2xl border border-apex-yellow/10 bg-apex-yellow/10 p-4 text-apex-yellow">
            <AlertTriangle className="mt-0.5 shrink-0" size={22} />
            <p className="text-sm font-bold leading-6 sm:text-base">
              积分使用说明：提交后不可修改。预测正确将按活动规则获得结算收益与生存资格加成；预测错误将扣除本次使用积分。
            </p>
          </div>

          <div className="mt-8 grid gap-3 border-t border-apex-line pt-5 sm:grid-cols-[0.45fr_1fr]">
            <SecondaryButton onClick={onCancel}>取消</SecondaryButton>
            <PrimaryButton onClick={onConfirm}>
              {canAfford ? "确认" : "积分不足，确认查看任务"}
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  label,
  value,
  valueClassName = "text-apex-white",
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:items-baseline">
      <span className="text-sm font-black text-apex-muted sm:text-2xl">{label}：</span>
      <span className={valueClassName}>{value}</span>
    </div>
  );
}

function getPredictionTitle(match: MatchMarket, choice: PredictionChoice) {
  if (choice === "home") {
    return `${match.homeTeam.name} 胜出`;
  }

  if (choice === "away") {
    return `${match.awayTeam.name} 胜出`;
  }

  return `${match.homeTeam.name} vs ${match.awayTeam.name} 平局`;
}
