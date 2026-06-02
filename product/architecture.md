# 世界杯主题活动 Architecture

## 1. 架构目标

当前阶段只做产品文档，不构建 UI。架构文档用于定义未来 Demo 或真实版本的模块边界、数据模型和接口预留。Demo 阶段所有数据先用 mock data。

## 2. 推荐前端结构

```txt
app/world-cup/page.tsx
components/world-cup/
  Banner.tsx
  RiskNotice.tsx
  ActivityRules.tsx
  ScheduleOverview.tsx
  PrizePoolSummary.tsx
  MatchPredictionSection.tsx
  TaskCenter.tsx
  Leaderboard.tsx
  UserCenter.tsx
  RewardShop.tsx
  TermsBlock.tsx
lib/world-cup/
  types.ts
  mock-data.ts
  derived.ts
  constants.ts
```

## 3. 领域模型

```ts
type ActivityStatus = "not_started" | "active" | "ended";
type RegistrationStatus = "guest" | "not_registered" | "registered";
type SurvivalStatus = "alive" | "eliminated";
type MatchStatus = "upcoming" | "trading" | "locked" | "settling" | "settled";
type PredictionChoice = "home" | "draw" | "away";
type TaskStatus = "incomplete" | "completed";
type RewardStatus = "available" | "insufficient_points" | "sold_out" | "disabled";
```

```ts
type WorldCupActivity = {
  title: string;
  startAtUtc: string;
  endAtUtc: string;
  exchangeStartAtUtc: string;
  exchangeEndAtUtc: string;
  finalPrizePool: number;
  currentStage: TournamentStage;
};
```

```ts
type MatchMarket = {
  id: string;
  stage: TournamentStage;
  homeTeam: Team;
  awayTeam: Team;
  kickoffAtUtc: string;
  score?: string;
  status: MatchStatus;
  poolPoints: number;
  probabilities: {
    home: number;
    draw: number;
    away: number;
  };
  requiredPoints: {
    home: number;
    draw: number;
    away: number;
  };
};
```

## 4. 数据流

```mermaid
flowchart TD
  A["mock-data.ts"] --> B["WorldCupPage"]
  B --> C["ActivityStatus"]
  B --> D["RegistrationStatus"]
  B --> E["Selected Match"]
  B --> F["Selected Prediction"]
  E --> G["MatchPredictionSection"]
  F --> G
  A --> H["TaskCenter"]
  A --> I["Leaderboard"]
  A --> J["UserCenter"]
  A --> K["RewardShop"]
```

## 5. 未来真实数据接口预留

Demo 不调用接口，但可按以下数据域预留：

| 数据域 | 未来来源 | Demo 来源 |
| --- | --- | --- |
| 活动配置 | 活动后台 | mock activity |
| 用户报名状态 | 用户系统/活动系统 | mock user |
| 任务进度 | 任务系统 | mock tasks |
| Prediction Spot 市场 | Prediction Spot API | mock matches |
| 比赛结果 | 官方赛果/市场结算 | mock result |
| 排行榜 | 活动排行服务 | mock leaderboard |
| 奖励库存 | 福利中心/库存系统 | mock rewards |
| 积分流水 | 积分账本 | mock point history |

## 6. 结算逻辑预留

```mermaid
flowchart TD
  A["比赛 Settled"] --> B["读取用户预测"]
  B --> C{"预测正确?"}
  C -->|正确| D["返还本金"]
  D --> E["按票数瓜分败方奖池"]
  E --> F["计算连胜倍率"]
  C -->|错误| G["扣除投入积分"]
  G --> H["连胜清零"]
  F --> I["写入积分流水"]
  H --> I
  I --> J["更新排行榜"]
```

Demo 阶段不实现真实结算，只在 mock data 中展示结算后的样例状态。

## 7. 生存淘汰预留

| 步骤 | 说明 |
| --- | --- |
| 阶段结束 | 最后一场比赛完成结算 |
| 延迟窗口 | 1 小时内生成积分排行榜快照 |
| 淘汰判断 | 按当前存活用户积分排名和阶段比例 |
| 同分保护 | 淘汰边界同分全部保留 |
| 状态更新 | alive 或 eliminated |

## 8. Demo 不做

- 不创建 API route。
- 不写数据库。
- 不接真实 Prediction Spot。
- 不接真实 Polymarket 或赛事数据。
- 不接钱包。
- 不做真实奖励发放。

## 9. AI Coding Agent 注意事项

任何后续 UI 或组件工作，都必须先读取 `product/spec.md` 和 `product/demo-restructure.md`，并保持 mock data first。不得因为 PRD 提到“动态拉取接口”就直接接入真实接口。
