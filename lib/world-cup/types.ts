export type ActivityStatus = "not_started" | "active" | "ended";

export type RegistrationStatus = "guest" | "not_registered" | "registered";

export type SurvivalStatus = "alive_safe" | "at_risk" | "eliminated";

export type MatchStatus =
  | "upcoming"
  | "trading"
  | "locked"
  | "settling"
  | "settled";

export type PredictionChoice = "home" | "draw" | "away";

export type TaskStatus =
  | "not_started"
  | "in_progress"
  | "claimable"
  | "completed";

export type RewardStatus =
  | "available"
  | "insufficient_points"
  | "sold_out"
  | "disabled";

export type Team = {
  name: string;
  code: string;
};

export type MatchMarket = {
  id: string;
  stage: string;
  homeTeam: Team;
  awayTeam: Team;
  kickoff: string;
  status: MatchStatus;
  countdown: string;
  poolPoints: number;
  score: string;
  probabilities: Record<PredictionChoice, number>;
  requiredPoints: Record<PredictionChoice, number>;
  history: {
    labels: string[];
    home: number[];
    draw: number[];
    away: number[];
  };
  userPrediction?: PredictionChoice;
};

export type ActivityUser = {
  name: string;
  address: string;
  registrationStatus: RegistrationStatus;
  points: number;
  rank: number;
  percentile: number;
  survivalStatus: SurvivalStatus;
  safetyMargin: number;
  cutLine: string;
  currentStage: string;
  streak: number;
  winRate: number;
  predictions: number;
  invites: number;
  inviteCode: string;
};

export type ActivityTask = {
  id: string;
  title: string;
  description: string;
  reward: number;
  progress: number;
  target: number;
  status: TaskStatus;
  action: string;
};

export type LeaderboardEntry = {
  rank: number;
  address: string;
  points: number;
  wins: number;
  streak: number;
  survivalStatus: SurvivalStatus;
  projectedShare: string;
  isCurrentUser?: boolean;
};

export type RewardItem = {
  id: string;
  group: "Grand Rewards" | "Premium Perks" | "Trading Credits";
  title: string;
  cost: number;
  stock: string;
  remaining: string;
  status: RewardStatus;
};

export type StageItem = {
  name: string;
  date: string;
  status: "completed" | "current" | "locked";
  cutLine: string;
};

export type RuleItem = {
  title: string;
  description: string;
};
