"use client";

import { useState } from "react";
import { user } from "@/lib/world-cup/mock-data";
import { Metric, SectionHeader, StatusBadge } from "./ui";
import { ShareRecordButton } from "./rewards-share";

type UserTab = "points" | "rewards" | "predictions";

const tabs: { id: UserTab; label: string }[] = [
  { id: "points", label: "Point History" },
  { id: "rewards", label: "Reward Redemption History" },
  { id: "predictions", label: "My Predictions" },
];

const pointHistory = [
  {
    time: "Jun 18 21:45",
    type: "Task Reward",
    description: "Campaign Registration",
    change: "+100",
  },
  {
    time: "Jun 18 21:50",
    type: "Prediction Cost",
    description: "Argentina vs Japan · Home",
    change: "-80",
  },
  {
    time: "Jun 18 23:58",
    type: "Prediction Settlement",
    description: "Correct prediction settlement",
    change: "+142",
  },
  {
    time: "Jun 19 00:02",
    type: "Streak Bonus",
    description: "Three correct predictions in a row",
    change: "+120",
  },
];

const rewardHistory = [
  { time: "Jun 17 12:20", reward: "VIP Pass", cost: "20,000", status: "Redeemed" },
  { time: "Jun 15 18:40", reward: "USDT Trial Fund", cost: "8,000", status: "Settled" },
  { time: "Jun 12 10:05", reward: "Signed Jersey", cost: "500,000", status: "Waitlisted" },
];

const predictions = [
  {
    match: "Argentina vs Japan",
    prediction: "Home",
    marketPrice: "80%",
    pointsUsed: "80",
    result: "Pending",
    settlement: "Locked",
  },
  {
    match: "Spain vs Germany",
    prediction: "Draw",
    marketPrice: "31%",
    pointsUsed: "31",
    result: "Correct",
    settlement: "+64",
  },
  {
    match: "France vs England",
    prediction: "Home",
    marketPrice: "38%",
    pointsUsed: "38",
    result: "Incorrect",
    settlement: "-38",
  },
];

export function UserCenter() {
  const [activeTab, setActiveTab] = useState<UserTab>("points");

  return (
    <section className="rounded-2xl border border-apex-line bg-apex-panel p-4 shadow-apex-panel md:p-6">
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <SectionHeader eyebrow="Account" title="User center" />
        <ShareRecordButton />
      </div>

      <div className="rounded-xl border border-apex-line-soft bg-black p-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-apex-muted">
              Wallet Address
            </p>
            <p className="mt-2 break-all text-lg font-black text-apex-white">
              {user.address}
            </p>
          </div>
          <StatusBadge status={user.survivalStatus} />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
          <Metric label="Current Points" value={user.points.toLocaleString()} accent />
          <Metric label="Current Rank" value={`#${user.rank}`} />
          <Metric label="Win Rate" value={`${user.winRate}%`} />
          <Metric label="Current Streak" value={`${user.streak}`} />
          <Metric label="Survival Status" value="Alive" helper={user.cutLine} />
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <div className="inline-grid min-w-full grid-cols-3 rounded-xl border border-apex-line bg-black p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-10 rounded-lg px-3 text-xs font-black transition md:text-sm ${
                activeTab === tab.id
                  ? "bg-apex-yellow text-black"
                  : "text-apex-muted hover:text-apex-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-apex-line-soft bg-black">
        {activeTab === "points" ? <PointHistoryTable /> : null}
        {activeTab === "rewards" ? <RewardHistoryTable /> : null}
        {activeTab === "predictions" ? <PredictionHistoryTable /> : null}
      </div>
    </section>
  );
}

function PointHistoryTable() {
  return (
    <table className="w-full min-w-[680px] text-left text-sm">
      <thead className="border-b border-apex-line-soft text-xs uppercase tracking-[0.14em] text-apex-muted">
        <tr>
          <th className="px-4 py-3">Time</th>
          <th className="px-4 py-3">Type</th>
          <th className="px-4 py-3">Description</th>
          <th className="px-4 py-3 text-right">Points Change</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-apex-line-soft">
        {pointHistory.map((item) => (
          <tr key={`${item.time}-${item.type}`}>
            <td className="px-4 py-4 text-apex-muted">{item.time}</td>
            <td className="px-4 py-4 font-bold text-apex-white">{item.type}</td>
            <td className="px-4 py-4 text-apex-muted">{item.description}</td>
            <td className="px-4 py-4 text-right font-black text-apex-yellow">
              {item.change}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function RewardHistoryTable() {
  return (
    <table className="w-full min-w-[620px] text-left text-sm">
      <thead className="border-b border-apex-line-soft text-xs uppercase tracking-[0.14em] text-apex-muted">
        <tr>
          <th className="px-4 py-3">Time</th>
          <th className="px-4 py-3">Reward</th>
          <th className="px-4 py-3">Cost</th>
          <th className="px-4 py-3">Status</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-apex-line-soft">
        {rewardHistory.map((item) => (
          <tr key={`${item.time}-${item.reward}`}>
            <td className="px-4 py-4 text-apex-muted">{item.time}</td>
            <td className="px-4 py-4 font-bold text-apex-white">{item.reward}</td>
            <td className="px-4 py-4 text-apex-yellow">{item.cost}</td>
            <td className="px-4 py-4 text-apex-muted">{item.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function PredictionHistoryTable() {
  return (
    <table className="w-full min-w-[760px] text-left text-sm">
      <thead className="border-b border-apex-line-soft text-xs uppercase tracking-[0.14em] text-apex-muted">
        <tr>
          <th className="px-4 py-3">Match</th>
          <th className="px-4 py-3">Prediction</th>
          <th className="px-4 py-3">Market Price</th>
          <th className="px-4 py-3">Points Used</th>
          <th className="px-4 py-3">Result</th>
          <th className="px-4 py-3">Settlement</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-apex-line-soft">
        {predictions.map((item) => (
          <tr key={`${item.match}-${item.prediction}`}>
            <td className="px-4 py-4 font-bold text-apex-white">{item.match}</td>
            <td className="px-4 py-4 text-apex-muted">{item.prediction}</td>
            <td className="px-4 py-4 text-apex-yellow">{item.marketPrice}</td>
            <td className="px-4 py-4 text-apex-muted">{item.pointsUsed}</td>
            <td className="px-4 py-4 text-apex-muted">{item.result}</td>
            <td className="px-4 py-4 font-black text-apex-yellow">{item.settlement}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
