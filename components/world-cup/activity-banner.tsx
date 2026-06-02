"use client";

import { useState } from "react";
import { ArrowUpRight, BarChart3, CircleDollarSign, QrCode, Share2, Trophy, X } from "lucide-react";
import { activity, user } from "@/lib/world-cup/mock-data";
import { PrimaryButton, SecondaryButton } from "./ui";

export function ActivityBanner() {
  const [shareOpen, setShareOpen] = useState(false);

  return (
    <>
      <section className="relative min-h-[620px] overflow-hidden border-b border-apex-line bg-black md:min-h-[680px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_73%_40%,rgba(255,221,61,0.22),transparent_16rem),radial-gradient(circle_at_66%_54%,rgba(244,244,242,0.10),transparent_22rem),linear-gradient(90deg,#000000_0%,#050505_38%,rgba(0,0,0,0.66)_62%,#000000_100%)]" />
        <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] [background-size:42px_42px]" />
        <HeroIllustration />

        <div className="relative z-10 mx-auto flex min-h-[620px] max-w-[1600px] items-center px-4 py-12 md:min-h-[680px] md:px-12 lg:px-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full border border-apex-line bg-apex-panel/80 px-4 py-2 text-sm font-bold text-apex-gold shadow-apex-panel md:text-base">
              2026 World Cup · Prediction Spot · Survival
            </div>

            <h1 className="mt-8 text-5xl font-black leading-none tracking-tight text-apex-white md:text-7xl lg:text-8xl">
              World Cup
              <span className="block bg-gradient-to-b from-apex-yellow to-apex-gold bg-clip-text text-transparent">
                Survival
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-apex-muted md:text-lg">
              Earn Prediction Points, predict match markets, stay above the cut
              line, and compete for the final pool.
            </p>

            <div className="mt-8">
              <p className="mb-3 text-sm font-semibold text-apex-muted">
                Event Countdown
              </p>
              <CountdownBlocks />
            </div>

            <p className="mt-7 text-sm text-apex-muted md:text-base">
              Event Time : Jun 11, 10:00 (UTC) - Jul 21, 10:00 (UTC)
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton className="rounded-full px-7">
                {user.registrationStatus === "registered" ? "Joined" : "Register +100 Points"}
                <ArrowUpRight className="ml-2 inline" size={16} />
              </PrimaryButton>
              <SecondaryButton
                onClick={() => setShareOpen(true)}
                className="rounded-full px-7"
              >
                <Share2 className="mr-2 inline" size={16} />
                Share Activity
              </SecondaryButton>
            </div>
          </div>
        </div>
      </section>

      {shareOpen ? <ActivityShareModal onClose={() => setShareOpen(false)} /> : null}
    </>
  );
}

function CountdownBlocks() {
  const items = [
    ["17", "DAY"],
    ["12", "HOUR"],
    ["33", "MIN"],
    ["09", "SEC"],
  ];

  return (
    <div className="flex flex-wrap items-center gap-3">
      {items.map(([value, label], index) => (
        <div key={label} className="flex items-center gap-3">
          <div className="grid size-20 place-items-center rounded-xl border border-apex-line bg-apex-panel/90 shadow-apex-panel">
            <div className="text-center">
              <p className="text-3xl font-black tabular-nums text-apex-gold">
                {value}
              </p>
              <p className="mt-1 text-xs font-bold text-apex-muted">{label}</p>
            </div>
          </div>
          {index < items.length - 1 ? (
            <span className="hidden text-2xl font-black text-apex-muted sm:block">
              :
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function HeroIllustration() {
  return (
    <div className="pointer-events-none absolute bottom-0 right-0 top-16 hidden w-[62%] overflow-hidden lg:block">
      <div className="absolute right-[12%] top-[15%] size-[440px] rounded-full border border-apex-yellow/20 bg-[radial-gradient(circle,rgba(255,221,61,0.18),rgba(255,221,61,0.04)_42%,transparent_70%)] blur-sm" />
      <div className="absolute bottom-[18%] right-[19%] size-48 rounded-full border border-apex-yellow/35 bg-black/80 shadow-apex-active">
        <div className="absolute inset-6 rounded-full border border-apex-yellow/25" />
        <CircleDollarSign className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-apex-gold" size={82} />
      </div>
      <div className="absolute bottom-[12%] right-[32%] h-56 w-24 rounded-t-full border border-apex-line bg-[linear-gradient(180deg,rgba(217,189,114,0.30),rgba(16,17,19,0.94))] shadow-apex-panel">
        <Trophy className="absolute -top-16 left-1/2 -translate-x-1/2 text-apex-gold" size={128} />
      </div>
      <div className="absolute right-[4%] top-[24%] flex rotate-12 items-end gap-2 opacity-80">
        {[70, 118, 86, 156, 112].map((height, index) => (
          <span
            key={index}
            className="w-7 rounded-t bg-gradient-to-t from-apex-line to-apex-white/80"
            style={{ height }}
          />
        ))}
      </div>
      <BarChart3 className="absolute right-[7%] top-[17%] rotate-12 text-apex-white/65" size={118} />
      <div className="absolute bottom-[23%] right-[42%] size-28 rounded-full border border-apex-line bg-[radial-gradient(circle_at_35%_35%,#F4F4F2,#7E8087_38%,#101113_70%)] opacity-90" />
      <div className="absolute bottom-0 right-0 h-48 w-full bg-gradient-to-t from-black to-transparent" />
      <div className="absolute left-0 top-0 h-full w-64 bg-gradient-to-r from-black to-transparent" />
    </div>
  );
}

function ActivityShareModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="activity-share-title"
    >
      <div className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-apex-yellow/60 bg-black shadow-[0_0_80px_rgba(255,221,61,0.16)]">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 grid size-10 place-items-center rounded-full border border-apex-yellow/30 bg-black/70 text-apex-yellow transition hover:bg-apex-yellow hover:text-black"
          aria-label="Close activity share modal"
        >
          <X size={22} />
        </button>

        <div className="relative min-h-56 overflow-hidden border-b border-apex-line">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_34%,rgba(255,221,61,0.30),transparent_13rem),linear-gradient(90deg,#000000_0%,#08090B_48%,rgba(255,221,61,0.10)_100%)]" />
          <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:34px_34px]" />
          <div className="absolute bottom-8 right-10 size-28 rounded-full border border-apex-yellow/30 bg-black/80">
            <CircleDollarSign className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-apex-gold" size={54} />
          </div>
          <Trophy className="absolute bottom-5 right-28 text-apex-gold/80" size={92} />
          <div className="relative z-10 p-6">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-apex-yellow">
              ApeX Campaign
            </p>
            <h3
              id="activity-share-title"
              className="mt-4 max-w-sm text-4xl font-black leading-none text-apex-white"
            >
              {activity.title}
            </h3>
            <p className="mt-3 max-w-xs text-sm font-bold text-apex-muted">
              Prediction markets. Survival ranking. One final pool.
            </p>
          </div>
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <p className="text-sm font-bold text-apex-muted">Invite Code</p>
            <p className="mt-2 text-3xl font-black tracking-[0.16em] text-apex-yellow">
              {user.inviteCode}
            </p>
            <p className="mt-4 text-sm leading-6 text-apex-white">
              Trade smarter on ApeX. Join the World Cup Survival Challenge and
              compete for campaign rewards.
            </p>
          </div>
          <div className="grid size-32 place-items-center rounded-2xl bg-apex-white text-black">
            <QrCode size={66} />
          </div>
        </div>
      </div>
    </div>
  );
}
