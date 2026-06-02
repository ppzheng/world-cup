"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { Copy, Download, QrCode, Send, X } from "lucide-react";
import { rewards, user } from "@/lib/world-cup/mock-data";
import { ApexCard, PrimaryButton, SectionHeader, SecondaryButton } from "./ui";

export function RewardShop() {
  return (
    <ApexCard>
      <SectionHeader eyebrow="Rewards Hub" title="Reward shop" />
      <div className="grid gap-3 md:grid-cols-3">
        {rewards.map((reward) => {
          const affordable = user.points >= reward.cost;
          return (
            <article key={reward.id} className="rounded-xl border border-apex-line-soft bg-black p-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-apex-yellow-soft">
                {reward.group}
              </p>
              <h3 className="mt-3 min-h-12 text-lg font-black text-apex-white">
                {reward.title}
              </h3>
              <p className="mt-3 text-2xl font-black text-apex-yellow">
                {reward.cost.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-apex-muted">
                Stock {reward.stock} · Remaining {reward.remaining}
              </p>
              <p className="mt-4 min-h-10 text-xs leading-5 text-apex-muted">
                {affordable
                  ? "Redeeming points may affect leaderboard survival."
                  : `You need ${(reward.cost - user.points).toLocaleString()} more points.`}
              </p>
              {affordable ? (
                <PrimaryButton className="mt-3 w-full">Exchange</PrimaryButton>
              ) : (
                <SecondaryButton className="mt-3 w-full">Insufficient Points</SecondaryButton>
              )}
            </article>
          );
        })}
      </div>
    </ApexCard>
  );
}

export function ShareRecordButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <SecondaryButton onClick={() => setOpen(true)} className="w-full md:w-auto">
        Share My Record
      </SecondaryButton>
      {open ? <ShareRecordModal onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function ShareRecordModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-record-title"
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-apex-yellow/60 bg-black shadow-[0_0_80px_rgba(255,221,61,0.16)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(255,221,61,0.18),transparent_34%),linear-gradient(135deg,rgba(255,221,61,0.08),transparent_44%)]" />
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-apex-yellow/30 text-apex-yellow transition hover:bg-apex-yellow hover:text-black"
          aria-label="Close share modal"
        >
          <X size={22} />
        </button>

        <div className="relative z-10 p-5 sm:p-7">
          <div className="rounded-2xl border border-apex-yellow/30 bg-apex-panel/80 p-5">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-apex-yellow">
              ApeX Campaign
            </p>
            <h3 id="share-record-title" className="mt-3 text-2xl font-black text-apex-white">
              World Cup Survival Challenge
            </h3>
            <p className="mt-2 text-sm text-apex-muted">
              Join my survival run and climb the prediction leaderboard.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <ShareMetric label="Rank" value={`#${user.rank}`} />
              <ShareMetric label="Points" value={user.points.toLocaleString()} />
              <ShareMetric label="Win Rate" value={`${user.winRate}%`} />
              <ShareMetric label="Streak" value={`${user.streak}`} />
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
              <div className="rounded-xl border border-apex-line bg-black p-4">
                <p className="text-xs text-apex-muted">Invite Code</p>
                <p className="mt-1 text-2xl font-black tracking-[0.14em] text-apex-yellow">
                  {user.inviteCode}
                </p>
              </div>
              <div className="grid size-24 place-items-center rounded-xl bg-apex-white text-black">
                <QrCode size={48} />
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <ShareAction icon={<Copy size={16} />} label="Copy Link" />
            <ShareAction icon={<Download size={16} />} label="Download Image" />
            <ShareAction label="Share to X" />
            <ShareAction icon={<Send size={16} />} label="Share to Telegram" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ShareMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-apex-line bg-black p-3">
      <p className="text-xs text-apex-muted">{label}</p>
      <p className="mt-1 text-xl font-black text-apex-white">{value}</p>
    </div>
  );
}

function ShareAction({ icon, label }: { icon?: ReactNode; label: string }) {
  return (
    <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-apex-line bg-apex-panel px-3 text-sm font-black text-apex-white transition hover:border-apex-yellow hover:text-apex-yellow">
      {icon}
      {label}
    </button>
  );
}
