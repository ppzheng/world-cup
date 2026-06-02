# 世界杯主题活动 Demo Restructure

## 1. 当前要求

本轮不构建 UI。本文档用于后续进入 Demo 开发时，指导如何从 PRD 产品结构拆分页面和 mock data。

## 2. Demo 目标

后续 UI Demo 应展示完整活动路径：

1. 活动报名状态。
2. 获取 Prediction Points 的任务体系。
3. 世界杯比赛预测。
4. 单场结算和连胜概念。
5. 生存赛阶段淘汰。
6. 排行榜和用户中心。
7. 积分兑换商城。
8. 分享战绩卡。

## 3. 建议目录

```txt
app/world-cup/page.tsx
components/world-cup/
  ActivityBanner.tsx
  RiskNotice.tsx
  ActivityRules.tsx
  ScheduleOverview.tsx
  PrizePoolSummary.tsx
  MatchSelector.tsx
  MatchMarketCard.tsx
  PredictionPanel.tsx
  PredictionConfirmModal.tsx
  TaskCenter.tsx
  Leaderboard.tsx
  UserCenter.tsx
  PointHistory.tsx
  PredictionHistory.tsx
  ExchangeHistory.tsx
  RewardShop.tsx
  ShareRecordCard.tsx
  TermsBlock.tsx
lib/world-cup/
  types.ts
  mock-data.ts
  derived.ts
  constants.ts
```

## 4. Mock Data 模块

```ts
type WorldCupActivityData = {
  activity: WorldCupActivity;
  user: MockUser;
  rules: RuleCard[];
  schedule: StageSchedule[];
  matches: MatchMarket[];
  tasks: ActivityTask[];
  leaderboard: LeaderboardEntry[];
  rewards: RewardItem[];
  histories: {
    points: PointHistoryItem[];
    predictions: PredictionHistoryItem[];
    exchanges: ExchangeHistoryItem[];
  };
};
```

## 5. 页面模块与数据

| 模块 | 数据 |
| --- | --- |
| ActivityBanner | activity、registrationStatus、countdown |
| RiskNotice | riskNotice copy |
| ActivityRules | rules |
| ScheduleOverview | schedule、currentStage |
| PrizePoolSummary | finalPrizePool、participants、aliveUsers |
| PredictionPanel | matches、selectedMatch、prediction choice |
| TaskCenter | tasks、refreshCountdown |
| Leaderboard | leaderboard、currentUserRank |
| UserCenter | user、point history、prediction history、exchange history |
| RewardShop | rewards、user points、exchange status |
| ShareRecordCard | rank、points、win rate、streak、invite code、QR placeholder |
| TermsBlock | elimination rules、exchange rules、reward issuance |

## 6. 状态矩阵

| 状态 | Demo 需要模拟 |
| --- | --- |
| 活动未开始 | Banner 倒计时开始，兑换按钮置灰 |
| 活动进行中 | 可报名、可做任务、可预测、可兑换 |
| 活动已结束 | 预测和兑换按时间分别禁用 |
| 未登录 | CTA 为登录 |
| 已登录未报名 | CTA 为立即报名 |
| 已报名 | CTA 为已报名 |
| 存活 | 可参与最终奖池争夺 |
| 已淘汰 | 可继续预测/任务/兑换，但不可瓜分最终奖池 |
| 任务未完成 | 去完成按钮 |
| 任务已完成 | 已完成状态 |
| 奖励售罄 | 兑换按钮禁用 |
| 积分不足 | 兑换按钮弱化或提示不足 |

## 7. 预测交互 Demo

```mermaid
flowchart TD
  A["选择场次"] --> B["更新比赛详情"]
  B --> C["展示主胜/平局/客胜概率和所需积分"]
  C --> D["点击预测按钮"]
  D --> E["打开确认弹窗"]
  E --> F["确认后显示 mock submitted 状态"]
```

Demo 只模拟提交成功状态，不写后端，不保存真实数据。

## 8. 后续实施顺序

| 步骤 | 说明 |
| --- | --- |
| 1 | 先建立 `types.ts` 和 `mock-data.ts` |
| 2 | 建立页面模块组件，不做复杂交互 |
| 3 | 加入比赛选择和预测弹窗 |
| 4 | 加入用户中心 Tabs |
| 5 | 加入商城按钮状态 |
| 6 | 做移动端响应式 QA |

## 9. 禁止事项

- 不接真实 Prediction Spot API。
- 不接真实赛事 API。
- 不实现真实积分账本。
- 不实现真实排行榜快照。
- 不实现真实兑换发放。
- 不连接钱包。

## 10. 下一步建议

在 PM 确认 `product/priorities.md` 中的开放问题后，再进入 mock schema 和 UI Demo。若直接进入 UI，容易把 PRD 中未确认的淘汰比例、任务上限和风控文案做成错误默认值。
