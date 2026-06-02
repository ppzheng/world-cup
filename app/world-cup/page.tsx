"use client";

import { useMemo, useState } from "react";
import { ApexNav } from "@/components/world-cup/apex-nav";
import { ActivityBanner } from "@/components/world-cup/activity-banner";
import { PointsGrowthLoop } from "@/components/world-cup/leaderboard";
import { PredictionMarket } from "@/components/world-cup/prediction-market";
import { RewardShop } from "@/components/world-cup/rewards-share";
import { CampaignDashboard } from "@/components/world-cup/status-summary";
import { TermsBlock } from "@/components/world-cup/terms";
import { UserCenter } from "@/components/world-cup/user-center";
import { matches, user } from "@/lib/world-cup/mock-data";
import type { PredictionChoice } from "@/lib/world-cup/types";

export default function WorldCupPage() {
  const [selectedMatchId, setSelectedMatchId] = useState(matches[0].id);
  const [selectedChoice, setSelectedChoice] = useState<PredictionChoice>("home");

  const selectedMatch = useMemo(
    () => matches.find((match) => match.id === selectedMatchId) ?? matches[0],
    [selectedMatchId],
  );

  return (
    <main className="min-h-screen bg-apex-black text-apex-white">
      <ApexNav />
      <div className="pointer-events-none fixed inset-0 opacity-35">
        <div className="h-full w-full bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <ActivityBanner />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 md:gap-6 md:px-8 md:py-8">
        <CampaignDashboard />
        <PredictionMarket
          matches={matches}
          selectedMatch={selectedMatch}
          selectedChoice={selectedChoice}
          onMatchChange={(matchId) => {
            setSelectedMatchId(matchId);
            setSelectedChoice("home");
          }}
          onChoiceChange={setSelectedChoice}
          userPoints={user.points}
        />
        <PointsGrowthLoop />
        <UserCenter />
        <RewardShop />
        <TermsBlock />
      </div>
    </main>
  );
}
