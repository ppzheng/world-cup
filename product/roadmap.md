# 世界杯主题活动 Roadmap

## Phase 0：PRD 消化与文档冻结

| 目标 | 交付物 |
| --- | --- |
| 从 PRD 提炼完整活动规则 | `product/spec.md` |
| 固化用户路径和信息架构 | `product/ux.md` |
| 明确 mock data 架构 | `product/architecture.md` |
| 定义后续 AI 迭代方式 | `product/ai-workflow.md` |
| 明确暂不构建 UI | `product/priorities.md` |

## Phase 1：产品缺口确认

| 工作 | 输出 |
| --- | --- |
| 确认淘汰阶段比例 | 更新生存赛表格 |
| 确认任务积分上限 | 更新任务中心规则 |
| 确认风控提醒文案 | 更新 Banner 和 Terms |
| 确认分享卡正式文案 | 更新用户中心和分享卡 |
| 确认奖品库存 | 更新兑换商城 |
| 确认 Prediction Spot 价格字段 | 更新预测区数据模型 |

## Phase 2：Mock Data 设计

| 工作 | 输出 |
| --- | --- |
| 设计 `WorldCupActivityData` | 活动配置、时间、状态、奖池 |
| 设计 `MockUser` | 报名、生存、积分、邀请、连胜 |
| 设计 `MockMatchMarket` | 场次、盘口、概率、积分消耗、状态 |
| 设计 `MockTasks` | 任务进度、奖励、刷新时间 |
| 设计 `MockLeaderboard` | 排名、积分、连胜、生存状态 |
| 设计 `MockRewards` | 奖品、库存、兑换状态 |

## Phase 3：低保真结构验证

| 工作 | 输出 |
| --- | --- |
| 模块顺序验证 | 页面信息架构稿 |
| 关键状态验证 | 未登录/未报名/已报名/淘汰/已结束 |
| 预测流程验证 | 场次选择、预测弹窗、确认态 |
| 商城流程验证 | 可兑换、积分不足、售罄、活动结束 |

## Phase 4：高保真 UI Demo

仅在产品文档和结构确认后进行。

| 工作 | 输出 |
| --- | --- |
| 构建 `/world-cup` 高保真页面 | Next.js + TS + Tailwind |
| 接入 mock data | 不接真实 API |
| 实现基础交互 | 下拉、Tab、弹窗、按钮状态 |
| 响应式 QA | Web、H5 |

## Phase 5：真实化预研

该阶段不是当前交付范围。

| 方向 | 关键问题 |
| --- | --- |
| Prediction Spot 接口 | 盘口、价格、状态、结果字段 |
| 积分账本 | 任务、预测、结算、兑换流水 |
| 排行榜快照 | 阶段淘汰、同分保护、延迟执行 |
| 奖励发放 | 库存、风控、失败状态、14 个工作日发放 |
| 福利中心 | 活动卡片上下架 |

## 推荐下一步

先召开一次 PRD 缺口确认会，重点确认淘汰比例、任务上限、风控文案、Prediction Spot 字段。确认后再进入 mock data schema 和低保真结构。
